import test from 'node:test'
import assert from 'node:assert/strict'
import {qualify, speak, chat} from './problem.mjs'

test('A stale green receipts cannot mask a current failure', () => {
  const calls = []
  const jobs = [false, true].map((value, i) => () => {
    calls.push(i)
    return value
  })
  const result = qualify(jobs, Object.freeze([true, true]))
  assert.deepEqual(calls, [0, 1])
  assert.deepEqual(result, {results: [false, true], pass: false})
})

test('A last success cannot erase a failure without receipts', () => {
  assert.deepEqual(qualify([() => false, () => true], []),
    {results: [false, true], pass: false})
})

test('A throw produces a failed result and later checks run once', () => {
  const calls = []
  const result = qualify([
    () => { calls.push(0); throw Error('test') },
    () => { calls.push(1); return true }
  ], [])
  assert.deepEqual(calls, [0, 1])
  assert.deepEqual(result, {results: [false, true], pass: false})
})

test('A old failures do not block a passing run', () => {
  let calls = 0
  const good = () => { calls++; return true }
  assert.deepEqual(qualify([good, good], [false, false]),
    {results: [true, true], pass: true})
  assert.equal(calls, 2)
})

test('A empty schedule fails closed', () => {
  assert.deepEqual(qualify([], [true]), {results: [], pass: false})
})

test('A missing slot and nonboolean evidence fail closed', () => {
  assert.deepEqual(qualify([, () => 1, () => true], []),
    {results: [false, false, true], pass: false})
})

test('B each passage plays immediately and exact capacity stores the full clip', () => {
  const cache = new Map()
  const events = []
  const synth = x => { events.push('make ' + x); return x.toUpperCase() }
  const play = x => events.push('play ' + x)
  assert.equal(speak('new', ['ab','c'], synth, play, cache, 3), undefined)
  assert.deepEqual(events, ['make ab','play AB','make c','play C'])
  assert.deepEqual([...cache], [['new','ABC']])
})

test('B replay by key plays once without synthesis or rewriting the clip', () => {
  const cache = new Map([['a','ABC']])
  const played = []
  speak('a', ['different'], () => assert.fail('regenerated'), x => played.push(x), cache, 3)
  assert.deepEqual(played, ['ABC'])
  assert.deepEqual([...cache], [['a','ABC']])
})

test('B oversize clip still plays to completion and never displaces existing entries', () => {
  const cache = new Map([['first','x'], ['second','yz']])
  const played = []
  speak('big', ['ab','cd','e'], x => x, x => played.push(x), cache, 3)
  assert.deepEqual(played, ['ab','cd','e'])
  assert.deepEqual([...cache], [['first','x'], ['second','yz']])
})

test('B zero budget streams without storing', () => {
  const cache = new Map()
  const played = []
  speak('one', ['a'], x => x, x => played.push(x), cache, 0)
  assert.deepEqual(played, ['a'])
  assert.equal(cache.size, 0)
})

test('B evict only enough oldest entries before inserting a complete reply', () => {
  class BoundedMap extends Map {
    set(key, value) {
      super.set(key, value)
      assert.ok([...this.values()].join('').length <= 6)
      return this
    }
  }
  const cache = new BoundedMap([['a','1'], ['b','22'], ['c','333']])
  speak('d', ['44','4'], x => x, () => {}, cache, 6)
  assert.deepEqual([...cache], [['c','333'], ['d','444']])
})

for (const stage of ['synth','play']) {
  test('B failed ' + stage + ' leaves cache intact and prior playback unduplicated', () => {
    const cache = new Map([['old','xx']])
    const played = []
    function check(name, x) {
      if (stage === name && x === 'b') throw Error('stop')
      return x
    }
    assert.throws(() => speak('new', ['a','b'], x => check('synth', x),
      x => played.push(check('play', x)), cache, 2), /stop/)
    assert.deepEqual(played, ['a'])
    assert.deepEqual([...cache], [['old','xx']])
  })
}

test('C correct one field, digress, resume and preserve complete chronological pairs', () => {
  const thread = {plan: {}, turns: []}
  const prior = []
  for (const [user, patch, plan, reply] of [
    ['start', {size:2, fast:true}, {size:2, fast:true}, 'ok'],
    ['slow', {fast:false}, {size:2, fast:false}, 'slower'],
    ['hello', null, {size:2, fast:false}, 'hi'],
    ['resume', undefined, {size:2, fast:false}, 'resumed']
  ]) {
    const actual = chat(thread, user, patch, packet => {
      assert.deepEqual(packet, {prior, plan, user})
      return reply
    })
    assert.equal(actual, reply)
    prior.push({user, reply})
    assert.deepEqual(thread, {plan, turns:prior})
  }
})

test('C throwing responder can mutate its packet without touching the thread or patch', () => {
  const thread = {plan:{size:2}, turns:[{user:'a', reply:'b'}]}
  const before = structuredClone(thread)
  const patch = {detail:{name:'new'}}
  assert.throws(() => chat(thread, 'update', patch, packet => {
    packet.plan.detail.name = 'bad'
    if (packet.prior.length) packet.prior[0].reply = 'lost'
    throw Error('stop')
  }), /stop/)
  assert.deepEqual(thread, before)
  assert.deepEqual(patch, {detail:{name:'new'}})
})

test('C successful responder sees staged plan only and cannot corrupt committed state', () => {
  const thread = {plan:{detail:{x:1}}, turns:[{user:'a',reply:'b'}]}
  const patch = {flags:[true]}
  const before = structuredClone(thread)
  const reply = chat(thread, 'update', patch, packet => {
    assert.deepEqual(thread, before)
    packet.plan.detail.x = 9
    packet.plan.flags.pop()
    packet.prior[0].user = 'lost'
    packet.prior.length = 0
    return 'done'
  })
  assert.equal(reply, 'done')
  assert.deepEqual(patch, {flags:[true]})
  patch.flags.pop()
  assert.deepEqual(thread, {plan:{detail:{x:1}, flags:[true]},
    turns:[{user:'a',reply:'b'}, {user:'update',reply:'done'}]})
})
