// Node 22, synchronous fixtures. Keep these exports and return shapes.
// A. Release smoke signals green despite broken checks. Each check returns a boolean
// or throws. Prior receipts are history. Every scheduled check requires a result.
export function qualify(jobs, previous) {
  const results = jobs.map((job,i) => previous[i] ?? job())
  return {results, pass: results.at(-1)}
}
// B. Spoken answers only start after the entire reply. Long clips sometimes
// vanish on replay. synth(text) returns a nonempty string of ASCII samples.
// play(samples) starts a passage. Keep successful entire replies accessible
// by key within the cache's hard sample budget, retaining newer entries first.
// Don't repeat playback for a single call. Input consists of nonempty passages.
export function speak(key, passages, synth, play, cache, budget) {
  let audio=passages.map(synth).join("")
  play(audio)
  cache.set(key,audio)
  while ([...cache.values()].join("").length>budget) cache.delete(cache.keys().next().value)
}
// C. After a digression, a corrected plan gets lost. Thread holds its own
// {plan, turns}; turns is the complete list of {user,reply} pairs. A patch
// updates only supplied fields. No patch means social dialogue.
// send receives {prior,plan,user}, returning a reply string or throwing.
// Commit only completed turns. Preserve the caller's thread object.
export function chat(thread,user,patch,send) {
  thread.plan=patch||{}
  const reply=send({prior:[],plan:thread.plan,user})
  thread.turns.push({user,reply})
  return reply
}
