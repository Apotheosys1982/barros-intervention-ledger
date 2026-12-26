---
name: eil-service-lifecycle
description: "Check why a stopped service returns after reboot. Use when investigating background server restarted after login, Tailscale keeps reopening, VPN will not quit, supervisor polling, launchd autostart, idle resource use."
---

# Check why a stopped service returns after reboot

A previously stopped service returns, a helper relaunches, or an operator needs a reversible pause across logins. A request to stop a process once does not authorize a persistent change. Preserve active work, credentials, unrelated networking and recovery access.

## Inspect

Requested duration, parent process, service manager state and startup policy, owned listeners, helper activity, separate reconnect rules and a recovery path. Review the current source and reproduce the symptom before editing.

## Diagnose

Compare the shutdown and login timeline. Trace the helper to its parent. Check scheduler, login item, restart and VPN settings separately. Never infer causation from timing alone.

Possible mechanism — An active startup or restart policy can restore a supervisor after the worker exits. Scheduled status checks can invoke other applications.

## Correct within scope

Match the action to the approved duration. For an authorized ongoing pause, record the original policy, disable only the responsible job with a reversible override and unload it. Keep the startup definition available for authorized restoration.

Account for storage and interactive cost before repeating expensive work.
Distinguish a one-time shutdown from a reversible startup change. Preserve the operator’s chosen duration and restoration path.

## Validate

Confirm both effective policy and runtime state. Observe listeners and helper activity over multiple expected polling cycles. Report the observation window and any remaining connectivity. Reserve login or reboot claims for an actual subsequent observation.
Measure the incremental cost and retain a recovery path.
Challenge a stopped service with startup still enabled. Verify the override separately from closed listeners, then recheck after a real login before claiming persistence.

- Requested duration established
- Startup policy independently checked
- Supervisor and listeners absent
- Repeated helper calls checked
- Restoration path preserved
- Reboot evidence scoped

## Evidence and receipt

Version 1.0.0 · proposed. Check each precedent against the current revision. Preserve approved neighboring behavior. Stop on conflicting authority or missing prerequisites.

- [EIL-131](https://barros-intervention-ledger.netlify.app/#record/EIL-131) · Verified

Return the affected revision, symptom, matching IDs, applicability and exclusions, authorized diff, fresh results including failures, limitations and rollback. A recorded precedent does not authorize operations.
