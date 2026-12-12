# Carrier 30RAP T197 and loss of flow while pump 2 runs

The sequence matters in the **30RAP-8T** alarm table. The flow-switch contacts closed initially and then opened for three seconds while pump 2 was running. That history distinguishes a loss of flow from a failure to establish it at startup. [Carrier 30RAP-8T alert table](https://www.shareddocs.com/hvac/docs/1005/Public/0E/30RAP-8T.pdf#page=83)

## What the controller does

For the configuration described in the guide, the control shuts down the compressors and turns off pump 2. If pump 1 is available, the control attempts to start it. The chiller may run again if that pump starts and the flow switch closes.

The table and the detailed explanation specify a manual reset for this alert. A qualified service technician should determine why the flow signal was lost before resetting it. [Carrier detailed alert descriptions](https://www.shareddocs.com/hvac/docs/1005/Public/0E/30RAP-8T.pdf#page=97)

## T197 and T196

The adjacent **T196** alert describes the corresponding flow-loss condition while pump 1 is running. Record the complete code and any related alarms before contacting the service provider, especially if the unit has two chilled-water pumps.

If the display also lists [A152](/guides/carrier-30rap-a152), record both codes. A152 summarizes availability across both circuits.

## What to tell the technician

Record the unit's full model and serial number, the controls or software documentation applicable to it, the displayed alert, when it occurred and whether another pump started. Carrier's table lists several possible causes, including wiring, a tripped pump circuit breaker and a contactor fault. Those are diagnostic possibilities, not a diagnosis of a particular machine.

## Confirm the controls version

Use the alarm table for the installed unit and software. Carrier documentation exists in different revisions and configurations. Do not assume the same code has an identical description on another chiller or revision. Leave electrical, pump and interlock checks to the service technician.
