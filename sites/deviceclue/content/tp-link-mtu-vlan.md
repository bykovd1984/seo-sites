# What does MTU VLAN do on a TP-Link TL-SG108E?

## What the uplink actually connects

Imagine the router is on port 1, a laptop on port 2 and a printer on port 3. With port 1 selected as the MTU uplink, the switch creates a separate pair for each ordinary port and the uplink. [TP-Link’s explanation of the three VLAN modes](https://static.tp-link.com/resources/document/TL-SG108E_V2_Easy_Smart_Configuration_Utility_UG.pdf#page=33)

| Path through this switch | Direct communication in this example |
| --- | --- |
| Laptop to router | Allowed |
| Printer to router | Allowed |
| Laptop to printer | Isolated |

## Why the internet works but printing fails

Both devices can reach the router, so a working internet connection cannot establish that the laptop can reach the printer locally. Before reinstalling a driver, check whether this symptom appeared immediately after a switch configuration change.

## Find the selected port

On the documented V2 interface, open **VLAN → MTU VLAN** and read **Current Uplink Port**. Trace that cable to its destination. Changing the selection rebuilds the port pairings, which can interrupt connected equipment. [TL-SG108E V2 uplink settings](https://static.tp-link.com/res/down/doc/TL-SG108E_V2_UG.pdf#page=35)

## When another VLAN mode makes sense

If two workstations and a printer must share one local group, the fixed pairings may be a poor fit. Review the port-based and 802.1Q options with the person managing the network. Record the current settings before changes. If you have several similar switches, [identify the correct unit in Easy Smart](/guides/tp-link-easy-smart-discovery) first.
