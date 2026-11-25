# Recognise HS3 Device Type 0x1410

## Plan Metadata

- **Revision:** 1
- **Status:** Approved
- **Last revised:** 2026-11-25
- **Issue:** [New HS3 not recognized (0x1410) + no control possible](https://github.com/Counterphase-Labs/ha-saj-local/issues/1)
- **Requirements:** `.github/work/requirements.md` (Compatibility, Model abstraction, Language, Testing, Releases), `custom_components/saj_local/docs/requirements.md` (Setup and detection, Changing settings, Diagnostics and debug logging, Languages), `frontend/docs/requirements.md` (Elements and setup), `mock/docs/requirements.md` (Simulated models, Scenarios)
- **Builds on:** the done plan [Add H2 Support With Shared Device Profiles](add-h2-support-with-shared-device-profiles.md)
- **Roadmap item:** the item "Support other SAJ models", Product `saj-local`, in [Roadmap project 1](https://github.com/orgs/Counterphase-Labs/projects/1)
- **Code style:** [the project code style](../code-style.md)

## Goal

An owner of an HS3-5K-S2, which reports device type `0x1410`, gets automatic detection and working control. An owner of any unverified model sees why control is locked, before and after the owner switches on Allow control.

## Issue

- The reporter installed a new HS3 with SAJ Local `1.0.0b1`, connected through the network port of the inverter.
- Automatic detection failed, so the reporter selected HS3 by hand and confirmed a warning about type `0x1410`.
- The reporter switched on Allow control, but every control stayed locked and the Control allowed sensor stayed off.
- The card said that control is off and linked to settings, where Allow control was already on.

## Investigation

| Finding | Evidence |
| --- | --- |
| The inverter reports type `0x1410` and a rated power of 5000 W | Diagnostics, registers `0x8F00` and `0x8F01` |
| The inverter is an HS3-5K-S2 | Reporter: the label says HS3-5K-S2-W-PX-BE |
| The product code is `xxxxxxxxxxxxxxx700`, the same as the PC Code in the SAJ app | Reporter: Product code entity and SAJ app |
| The readings in SAJ Local agree with the SAJ app | Reporter |
| The neutral-earth voltage fault was real, and SAJ Local read the fault correctly | Diagnostics: bit 14 of `0x4007`. Reporter: the SAJ app showed the same alarm, which later cleared |
| The HS3 profile recognises only `0x1610` | HS3 model profile |
| The hand selection makes the model unverified | Diagnostics: `profile_detected` is false |
| Allow control is on, but the system refuses writes | Diagnostics: `control_enabled` is true. Screenshot: Control allowed is off |
| The block is required behaviour | Changing settings (integration requirements): an unverified model is never written to |
| No write reached the inverter | Diagnostics: zero writes and no last write |
| The unit operates on one phase | Diagnostics: L2 and L3 voltages are zero on the backup output, grid output and Meter A |
| The HS3-5K-S2 is single-phase, with two solar inputs | SAJ datasheet |
| The card message is misleading | Screenshot: the card says control is off and links to settings, where Allow control is on |
| The model confirmation does not state the effect on control | Model confirmation text |
| The Allow control help text and the control confirmation say that settings change and control entities are enabled. On an unverified model, neither occurs | Translations, and the control set is enabled only when control is allowed |
| The status card shows "Control off" for both lock reasons, and the weekday control is disabled with no reason | Status card and weekday feature of the cards |
| The refusal message for an unverified model gives no next step | Translations |
| Power control schedules are checked against Allow control, not against Control allowed. An unverified system accepts a schedule that never runs | Power control options flow |
| On an unverified model, Allow control does not enable the control entities. Changing settings (integration requirements) says that switching writing on enables the controls | Control set handling at load |
| No mechanism removes entities when the shape of a system changes | Entity registry handling in the integration |
| The simulator has one HS3, with type `0x1610` and three phases, and a scenario cannot set the device type | Simulator models and scenarios |
| The diagnostics do not hold the product code | The `product_code` entity is disabled, and the snapshot holds only registers that were read |

Not established:

- If a write to the HS3 control registers works on type `0x1410`. No write was tested.
- If the product code holds a value unique to the unit.

No SAJ document that lists `0x1410`, or that maps product codes to models, was found.

## Scope

In:

- Recognition of `0x1410` as a one-phase, two-string HS3.
- Control entities that Allow control enables on an unverified model, locked.
- A correct explanation of a lock caused by an unverified model, in setup, in Configure, on the cards, in the refusal message and in repairs.
- Power control schedules that obey Control allowed.
- The identity registers in the diagnostics download.
- A one-phase `0x1410` HS3 in the simulator, and a scenario setting for the device type.
- Translations, tests, the feature lists and the user documentation for these changes.

Out:

- Writes to an unverified model.
- Other unrecognised device types.
- Changes to the HS3 fault map.

## Settled Decisions

1. **The block on writes to an unverified model stays.** Record: Changing settings (integration requirements).
2. **Allow control enables the control entities on an unverified model too, and each control is locked.** Switching writing on enables the controls, and an unverified model is never written to. Record: Changing settings (integration requirements).
3. **Type `0x1410` is recognised as an HS3 on the evidence of the label and the readings.** The label names an HS3-5K-S2, the readings agree with the SAJ app, and the HS3 fault map read a real fault correctly.
4. **No write test occurs before the release.** The label and the readings are sufficient evidence, and the fix ships without one more round with the reporter.
5. **Every HS3 control is available on `0x1410`, power control and EMS included.** The model is a confirmed HS3.
6. **Type `0x1410` has one phase and two strings.** The diagnostics show one active phase, and the HS3-5K-S2 datasheet lists two solar inputs.
7. **An existing `0x1410` system stops providing L2 and L3 entities, and the registry entries of those entities are removed.** This is a breaking change under an approved exception to Compatibility (global requirements). No compatibility layer is added.
8. **The entity removal is new behaviour that applies only when a system's recognised shape has fewer phases than the entities in the registry.** Only `0x1410` systems meet this condition in this release.
9. **Allow control keeps its stored value when a system becomes verified.** The owner already confirmed the control warning.
10. **The beta release notes name the entity removal, and that an unverified system with Allow control on gets its control entities, locked, at the first load after the update.** The owner learns of both changes, and of the higher request load, before the update.
11. **The Control allowed sensor gains a reason attribute.** The values are `allowed`, `control_off` and `model_unverified`. Every card element that shows a lock uses the attribute: the lock message, the status card and the weekday control.
12. **A lock with reason `model_unverified` says that the controls are locked because the inverter is not supported, and links to the user documentation.** The lock message, the status card and the weekday control each say this. The link to settings does not solve this lock, so the card does not show the link.
13. **The model confirmation, the Allow control help text and the control confirmation state that the controls of an unsupported inverter appear but stay locked.** The control confirmation says this in setup and in Configure, so the owner knows why the controls do not work.
14. **The refusal message for an unverified model, the unsupported device repair and the automatic detection failure say that the inverter is not supported and tell the owner what to do next.** Each text links to the troubleshooting page.
15. **A repair is open while the model is unverified and Allow control is on.** The repair says that the controls are locked because the inverter is not supported, and links to the troubleshooting page and the issue tracker. SAJ Local clears the repair when Allow control is off or the model becomes verified. An owner who does not use the cards sees the lock in Home Assistant itself.
16. **Power control schedules are accepted only when Control allowed is on.** A schedule on a locked system never runs, so the owner must not create one.
17. **The diagnostics download always includes registers `0x8F0D` to `0x8F1C`.** SAJ Local reads the block once at each load, also when the entities are disabled.
18. **The diagnostics show the versions in full and mask the product code to the last three characters.** If the product code holds a value unique to the unit is not established, and the model comes from the inverter label. Record: Diagnostics and debug logging (integration requirements).
19. **The simulator gets a one-phase HS3 model with type `0x1410`, 5000 W, from the reporter's readings, and one shipped scenario for the model.** A developer can check the new detection and the one-phase entities in Home Assistant. Record: Simulated models (simulator requirements).
20. **A simulator scenario can set the device type that the simulated controller reports.** A real controller of a different hardware version reports a different type, and the setting gives a live check of the unverified lock. Record: Scenarios (simulator requirements).

## Work

1. **Device type.** Automatic detection selects the HS3 for `0x1410`, with one phase and two strings, and with every HS3 control. A system selected by hand as HS3 becomes verified.
2. **Entity update.** An existing `0x1410` system has no L2 or L3 entities after the update, and keeps all other entities, names and history. A `0x1610` or H2 system loses no entity.
3. **Locked controls.** On an unverified model, switching on Allow control enables the control entities, and every write to them is refused.
4. **Lock explanation.** The Control allowed sensor gives the reason. The lock message, the status card and the weekday control each say that an unsupported inverter is the cause.
5. **Setup and Configure texts.** The model confirmation, the Allow control help text and the control confirmation say that the controls of an unsupported inverter appear but stay locked.
6. **Refusal and repair texts.** The refusal message, the unsupported device repair and the detection failure say that the inverter is not supported, and name the next step.
7. **Locked control repair.** The repair opens when an unverified system loads with Allow control on, and closes when Allow control is off or the model is verified.
8. **Power control schedules.** The options flow refuses a new schedule while Control allowed is off, and names the reason.
9. **Diagnostics.** A download shows the identity block by the rules of the settled decisions, with no full product code.
10. **Simulator.** The one-phase `0x1410` model and scenario run in the development environment. A scenario with an unknown device type shows the locked controls, the repair and the message that the inverter is not supported.
11. **Languages.** Each new or changed text exists in every target language.
12. **Documentation.** The integration, card and simulator feature lists describe the delivered behaviour. The supported equipment page names the HS3-5K-S2. These user pages agree with the behaviour: supported equipment, getting started, changing settings, power control, troubleshooting, faults and repairs, and entities and prefix. The troubleshooting page has an entry for "Allow control is on, but control is locked".

## Errors and failure behaviour

- If the identity block is refused or gets no answer, the diagnostics list the failed request, and the load of the integration continues.
- If the removal of a registry entry fails, the load continues, and the debug log names the entity.
- If the inverter refuses a write on `0x1410`, SAJ Local shows the write error to the owner.

## Data changes

- Before the update, the owner of a `0x1410` system makes a Home Assistant backup. A restore of the backup returns the removed entity registry entries.
- The stored config entry, options and stores do not change, so no migration is added.

## Compatibility

- The project is in beta, at `1.0.0b1`.
- The removal of L2 and L3 entities on `0x1410` systems is the one breaking change, under the settled decision on the entity removal.
- The new sensor attribute, the diagnostics fields and the simulator scenario setting add to the existing interfaces and break nothing.
- The sensor attribute and the cards ship together, so the cards have no behaviour for a sensor without the attribute.
- A system with type `0x1610` or an H2 type does not change.

## Tests and verification

- Unit tests cover model resolution for `0x1410`, the entity update, the control entities on an unverified model, the opening and closing of the locked control repair, each lock reason in the sensor and in each card element, the confirmation flows, the schedule check, and the masked diagnostics.
- Unit tests cover a refused identity read and a failed registry removal.
- Simulator unit tests cover the `0x1410` model and the device type setting. The shipped-scenario test covers the new scenario.
- `make ci` passes, with the 100 % coverage gate.
- A live check on the simulator shows automatic detection of `0x1410` with one phase, and the unverified lock with its message.

## Dependencies and risks

- Caution: no write to type `0x1410` was tested. If a control register has a different meaning on this type, a write can change the wrong setting on the inverter. The risk is very low. The inverter is a confirmed HS3, the HS3 control registers are well tested, and a different register map between HS3 models is very unlikely. The matching readings and the correct fault reading agree with this.
- Caution: after the update, the reporter's system accepts changes at once, and the request load increases, because Allow control is already on.

## Revisions

| Revision | Date | What changed |
| --- | --- | --- |
| 1 | 2026-11-25 | First draft from the investigation of the issue and the answers of the reporter. |
