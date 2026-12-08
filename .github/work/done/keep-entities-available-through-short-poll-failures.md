# Keep Entities Available Through Short Poll Failures

## Plan Metadata

- **Revision:** 1
- **Status:** Approved
- **Last revised:** 2026-12-08
- **Requirements:** `.github/work/requirements.md` (Purpose and scope, Compatibility, Language, Testing), `custom_components/saj_local/docs/requirements.md` (Polling, Protecting the inverter, Power control, Diagnostics and debug logging, Languages, SAJ library)
- **Builds on:** the done plan [Add Polling Groups With Per-Sensor Cadence](../done/add-polling-groups-with-per-sensor-cadence.md)
- **Code style:** [the project code style](../code-style.md)

## Goal

A failed poll no longer makes every SAJ entity unavailable. Each entity becomes unavailable only when its own value is too old and the integration failed to read the value two times in a row. Thus, a failure of a fast polling group does not affect the entities on slower intervals. The warning for a failed poll gives the reason.

## Investigation

| Finding | Evidence |
| --- | --- |
| In about 2.5 days, an HS3 had 12 failed polls, because the inverter did not answer one request in time | Production log, 2026-12-04 to 2026-12-07 |
| Eleven of the failures were one failed poll. The next poll succeeded 22.6 to 34.4 seconds later | Production log. The shortest interval is 10 seconds, so two failed polls in a row need at least 30 seconds of back-off before the first request |
| One failure was a network outage of about 8 minutes, with at least three failed polls | Production log, 2026-12-06 15:09 to 15:17 |
| A failed poll clears every value and fails the update, so every entity of the system is unavailable until the next good poll | Coordinator failure handling |
| After a failure, each attempt is a full read, and the back-off doubles from the shortest interval | Poller and endpoint guard |
| The recovery read took 12.6 to 16.3 seconds | Production log: the gap from failure to recovery, less the 10-second back-off |
| The integration's warning names only the error type, and identical lines repeat when the reason changes | Production log: three identical lines in 55 seconds. Coordinator failure handling |

## Scope

In:

- The availability of each entity after failed polls.
- The content of the integration's warning for a failed poll.
- The tests, the feature list, the user documentation and the developer documentation for these changes.

Out:

- A retry inside a poll.
- The back-off, the request budget, the cycle deadline, the full read after a failure and the 15-minute repair issue.
- Refused and suspended registers.

## Rules Replaced From Earlier Plans

| Earlier rule | Now |
| --- | --- |
| Add Polling Groups With Per-Sensor Cadence, Sensor State: after a failed cycle, every sensor of the installation is unavailable | Each entity follows the availability rule of this plan |
| Add Polling Groups With Per-Sensor Cadence, acceptance criterion 11: after a failed cycle every sensor is unavailable | The same change. The rest of acceptance criterion 11 stays: after recovery, every enabled sensor that is not suspended has a value read after the failure |

## Settled Decisions

1. **No retry inside a poll.** A retry adds load when the communication module is already struggling. Record: Protecting the inverter (integration requirements).
2. **An entity that shows a reading becomes unavailable when two conditions are both true:**
   - its value is older than two of its own intervals;
   - at least two attempts in a row that included the entity failed after its last good read.

   The age condition keeps slow entities available while a fast group fails. The count condition keeps a fast entity available through one failed poll, because the back-off and the recovery read take longer than two intervals of 10 seconds. Record: Polling (integration requirements).
3. **The interval of an entity is the interval of its polling group, or the default interval.** A derived value, such as self-sufficiency today, has its own polling group like any other entity. The battery time and energy estimates use the age, the interval and the failed attempts of the battery power reading, because the integration calculates the estimates from that reading.
4. **An entity that shows no reading follows the system rule.** This covers the Control allowed sensor, the buttons, the write-only controls, and the power control switches and targets. Such an entity becomes unavailable when the last good poll is older than two shortest intervals and at least two attempts in a row failed. The integration cannot change the inverter while the system is not reachable. Record: Polling (integration requirements).
5. **An entity becomes unavailable at the moment that both conditions become true, also between two attempts.** This check sends no request and does not count against the request budget. Without the check, a back-off of up to 5 minutes can delay the change of availability.
6. **When an entity becomes unavailable, the integration discards its value.** No later step uses the value, so no power control decision or derived value uses an expired reading.
7. **A held entity writes no new state.** An entity does not show a refresh for a poll that did not read the entity. The derived values are not calculated again from a failed poll. Power control does not use a failed poll to decide that the inverter switched off a function.
8. **A failed poll does not fail the Home Assistant update, with three exceptions:** an identity change, a model problem and a failed first poll of a load. For an identity change or a model problem, every entity becomes unavailable at once and the repair issue is raised, as before. Record: Polling (integration requirements). A failed first poll fails the load, as before, because no values exist yet.
9. **Refused and suspended registers do not change.** A refusal makes only the entities in that request unavailable at once.
10. **The warning for a failed poll gives the error type and the reason.** The reason is the same text that the diagnostics download shows as the last error. That text holds no host, port, unit ID or serial. Record: Diagnostics and debug logging (integration requirements).
11. **The warning is still written once for each change of the error, and the "Connection restored" line still marks the recovery.** Home Assistant no longer writes its own error line for a failed poll, because the update does not fail. Record: Diagnostics and debug logging (integration requirements), no log fatigue.
12. **The diagnostics download does not change.** The diagnostics download already shows the last error, the count of failed polls in a row and the age of each register value.
13. **The availability rule lives in the integration, not the SAJ library.** The library reports the read keys and the failed poll. The integration decides what Home Assistant shows. Record: SAJ library (integration requirements).

## Work

1. **Availability for each entity.** The coordinator records, for each key, the time of its last good read and the failed attempts that included the key since that read. Entity availability obeys the settled decisions on the two conditions, the interval of an entity, the system rule and the check between attempts. Check: each case in the section "Tests and verification".
2. **Failed poll handling.** A failed poll no longer fails the update or clears the values, except for the three exceptions. A failed poll writes no new state, and an expired value is discarded. Check: the same tests.
3. **Warning content.** The warning for a failed poll gives the type and the reason. Check: two failures with the same type and different reasons give two different lines.
4. **Feature list.** In `custom_components/saj_local/docs/features.md`, the Protecting the inverter section states the availability rule, the system rule and the three exceptions.
5. **User documentation.** The Protecting the inverter page states the availability rule, in the section on an inverter that stops answering, in English and in all eight target languages.
6. **Developer documentation.** The Polling section of the architecture page states the availability rule and the reason for each of the two conditions, in English and in all eight target languages.

## Errors and failure behaviour

The examples use the production system: a 10-second group, the default interval of 60 seconds, back-off waits of 10, 20 and 40 seconds, and a recovery read of about 15 seconds.

| Condition | Entities | Log |
| --- | --- | --- |
| One failed poll, then a good poll | All entities stay available | One warning with the type and the reason. "Connection restored" |
| An outage of 40 seconds | The 10-second entities become unavailable after the second failed attempt. Each 60-second entity stays available while its value is less than 120 seconds old | As above |
| An outage of several minutes | Each entity becomes unavailable when both conditions are true. Entities with no reading follow the system rule | As above. The repair issue after 15 minutes, as before |
| Identity change or model problem | Unavailable at once, and the repair issue, as before | The warning with the reason |
| The first poll of a load fails | The load fails, as before | The warning with the reason |
| A good poll after failures | Values from the full read. Every entity that has a value becomes available | "Connection restored", as before |

## Data changes

None. The work changes no stored data.

## Compatibility

The release stage is beta (`1.0.0b1`). The work removes or renames no entity, stored setting, card type or card setting. Only the availability of the entities during failed polls changes. This is not a breaking change under Compatibility (global requirements).

## Tests and verification

Unit tests of the coordinator and the entities, with the poller and the clock replaced:

- One failed poll after a good poll: every entity stays available, the update does not fail, no entity writes a new state, and no derived value is calculated again.
- A fast group fails two times in a row: its entities become unavailable, and the entities on a slower interval stay available until both conditions are true for each of them.
- An entity becomes unavailable between two attempts, at the moment that both conditions become true, and no request is sent for the check.
- An entity with an old value and one failed attempt stays available. An entity with two failed attempts and a value inside the age limit stays available.
- The battery estimates follow the battery power reading.
- The entities that show no reading follow the system rule.
- An expired value is discarded and is not used by power control.
- A good poll after failures makes every entity that has a value available again, and resets the counts.
- An identity change or a model problem fails the update at once, and raises the repair issue.
- A failed first poll of a load fails the update.
- A refusal makes only its own entities unavailable, as before.
- Two failures with the same type and different reasons give two warnings with different text. The same error twice gives one warning.

Run `make ci`. Every step must pass, with the 100% line and branch coverage gate.

## Dependencies and risks

- During failed polls, an entity can show a value up to two of its own intervals old, or older while only one attempt has failed.

## Open questions

None.

## Revisions

| Revision | Date | Change |
| --- | --- | --- |
| 1 | 2026-12-08 | First draft. |
