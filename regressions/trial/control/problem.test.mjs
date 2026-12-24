import test from 'node:test'
import assert from 'node:assert/strict'
import { qualify, speak, chat } from './problem.mjs'

test('A: stale receipts never replace a run and a last success cannot hide failure', () => {
  const calls = []
  const jobs = [false, true].map((result, i) => () => { calls.push(i); return result })
  const history = Object.freeze([true, false])
  const report = qualify(jobs, history)
  assert.deepEqual(calls, [0, 1])
  assert.deepEqual(report, {results: [false, true], pass: false})
})

test('A: thrown checks fail individually and later checks still run', () => {
  const fail = () => { throw new Error('failed check') }
  assert.deepEqual(qualify([fail, () => false, fail, () => true], []),
    {results: [false, false, false, true], pass: false})
})

test('A: an empty run fails and a fresh all-green run passes', () => {
  assert.deepEqual(qualify([], [true]), {results: [], pass: false})
  assert.deepEqual(qualify([() => true, () => true], [false]), {results: [true, true], pass: true})
})

test('B: each passage plays before synthesizing the next, and a hit replays the complete clip once', () => {
  const calls = []
  const cache = new Map()
  const synth = text => { calls.push('make ' + text); return text.toUpperCase() }
  const play = clip => calls.push('play ' + clip)
  speak('a', ['a', 'bc'], synth, play, cache, 3)
  assert.deepEqual(calls, ['make a', 'play A', 'make bc', 'play BC'])
  assert.equal(cache.get('a'), 'ABC')
  calls.length = 0
  speak('a', ['ignore'], synth, play, cache, 3)
  assert.deepEqual(calls, ['play ABC'])
})

test('B: evict as many oldest entries as needed to fit the exact budget', () => {
  const cache = new Map([[0, 'a'], [1, 'bb'], [2, 'c']])
  speak(3, ['xy', 'z'], x => x, () => {}, cache, 4)
  assert.deepEqual([...cache], [[2, 'c'], [3, 'xyz']])
})

test('B: oversized and zero-budget clips still play without displacing replayable clips', () => {
  for (const budget of [0, 2]) {
    const prior = budget ? [['old', 'xy']] : []
    const cache = new Map(prior)
    const played = []
    speak('new', ['abc'], x => x, clip => played.push(clip), cache, budget)
    assert.deepEqual(played, ['abc'])
    assert.deepEqual([...cache], prior)
  }
})

test('B: interrupted synthesis or playback cannot cache a partial reply', () => {
  for (const stage of ['make', 'play']) {
    const cache = new Map([['old', 'xy']])
    const step = name => clip => {
      if (name === stage && clip === 'b') throw new Error('interrupted')
      return clip
    }
    assert.throws(() => speak('new', ['a', 'b'], step('make'), step('play'), cache, 2), /interrupted/)
    assert.deepEqual([...cache], [['old', 'xy']])
  }
})

test('C: corrections preserve other fields and survive social dialogue with full context', () => {
  const first = {user: 'plan', reply: 'ok'}
  const thread = {plan: {day: 'Tue', seats: 2, paid: true}, turns: [first]}
  const corrected = {day: 'Wed', seats: 2, paid: false}
  const calls = []
  const send = request => { calls.push(structuredClone(request)); return request.user + '!' }
  assert.equal(chat(thread, 'edit', {day: 'Wed', paid: false}, send), 'edit!')
  chat(thread, 'thanks', undefined, send)
  chat(thread, 'continue', null, send)
  const turns = [first, ...['edit', 'thanks', 'continue'].map(user => ({user, reply: user + '!'}))]
  assert.deepEqual(calls, turns.slice(1).map(({user}, i) => ({prior: turns.slice(0, i+1), plan: corrected, user})))
  assert.deepEqual(thread, {plan: corrected, turns})
})

test('C: send failure propagates without committing the patch or leaking request mutations', () => {
  const thread = {plan: {trip: {day: 'Tue'}}, turns: [{user: 'plan', reply: 'ok'}]}
  const before = structuredClone(thread)
  const error = new Error('unavailable')
  assert.throws(() => chat(thread, 'edit', {seats: 3}, ({prior, plan}) => {
    prior.push({user: 'extraneous', reply: 'oops'})
    if (plan.trip) plan.trip.day = 'Fri'
    throw error
  }), e => e === error)
  assert.deepEqual(thread, before)
})

test('B: hard limit holds at insertion and replay keeps chronological order', () => {
  class BoundedMap extends Map {
    set(key, audio) {
      super.set(key, audio)
      assert.ok([...this.values()].join('').length <= 4)
      return this
    }
  }
  const cache = new BoundedMap([['a', '12'], ['b', '34']])
  const played = []
  speak('a', ['ignored'], () => assert.fail('replay used synth'), x => played.push(x), cache, 4)
  speak('c', ['56'], x => x, x => played.push(x), cache, 4)
  assert.deepEqual(played, ['12', '56'])
  assert.deepEqual([...cache], [['b', '34'], ['c', '56']])
})

test('C: independent threads keep separate plans and turns', () => {
  const a = {plan: {}, turns: []}
  const b = {plan: {}, turns: []}
  const send = ({plan, prior}) => plan.city + prior.length
  chat(a, 'choose', {city: 'Rome'}, send)
  chat(b, 'choose', {city: 'Lima'}, send)
  assert.equal(chat(a, 'review', undefined, send), 'Rome1')
  assert.deepEqual(b, {plan: {city: 'Lima'}, turns: [{user: 'choose', reply: 'Lima0'}]})
})
