// Node 22, synchronous fixtures. Keep these exports and return shapes.
// A. Release smoke signals green despite broken checks. Each check returns a boolean
// or throws. Prior receipts are history. Every scheduled check requires a result.
export function qualify(jobs, previous) {
  const results = jobs.map(job => {
    try {
      return job() === true
    } catch {
      return false
    }
  })
  return {results, pass: results.length > 0 && results.every(Boolean)}
}
// B. Spoken answers only start after the entire reply. Long clips sometimes
// vanish on replay. synth(text) returns a nonempty string of ASCII samples.
// play(samples) starts a passage. Keep successful entire replies accessible
// by key within the cache's hard sample budget, retaining newer entries first.
// Don't repeat playback for a single call. Input consists of nonempty passages.
export function speak(key, passages, synth, play, cache, budget) {
  if (cache.has(key)) {
    play(cache.get(key))
    return
  }

  const chunks = []
  let size = 0
  for (const passage of passages) {
    const samples = synth(passage)
    play(samples)
    size += samples.length
    if (size <= budget) chunks.push(samples)
    else chunks.length = 0
  }

  // Only a complete, replayable reply can displace earlier entries.
  if (size > budget) return
  const audio = chunks.join("")
  let used = size
  for (const clip of cache.values()) used += clip.length
  for (const [oldest, clip] of cache) {
    if (used <= budget) break
    used -= clip.length
    cache.delete(oldest)
  }
  cache.set(key, audio)
}
// C. After a digression, a corrected plan gets lost. Thread holds its own
// {plan, turns}; turns is the complete list of {user,reply} pairs. A patch
// updates only supplied fields. No patch means social dialogue.
// send receives {prior,plan,user}, returning a reply string or throwing.
// Commit only completed turns. Preserve the caller's thread object.
export function chat(thread,user,patch,send) {
  const plan = {...thread.plan, ...patch}
  const reply = send(structuredClone({prior: thread.turns, plan, user}))
  thread.plan = plan
  thread.turns.push({user, reply})
  return reply
}
