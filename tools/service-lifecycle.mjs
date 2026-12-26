// Evaluate an observed reversible startup pause. No host commands or state changes.
export function assessPause(observation, minimumSeconds) {
  if (!Number.isFinite(minimumSeconds) || minimumSeconds <= 0)
    throw new RangeError("Specify the required observation window");
  const {
    disabledOverride,
    jobLoaded,
    supervisorSeen,
    listenerSeen,
    statusPollSeen,
    samples,
    durationSeconds,
  } = observation;
  const quiet =
    jobLoaded === false &&
    supervisorSeen === false &&
    listenerSeen === false &&
    statusPollSeen === false &&
    Number.isSafeInteger(samples) &&
    samples >= 2 &&
    Number.isFinite(durationSeconds) &&
    durationSeconds >= minimumSeconds;
  return {
    quiet,
    startupDisabled: disabledOverride === true,
    pauseVerified: quiet && disabledOverride === true,
  };
}
