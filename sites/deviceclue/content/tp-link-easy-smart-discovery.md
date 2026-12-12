# TP-Link Easy Smart Configuration Utility finds my switch but won’t open it

## If the list is empty

Confirm that the label identifies an Easy Smart model supported by your utility. Check that the switch is powered and the computer is connected to its local network. Launch the utility and choose **Refresh** after moving the cable or changing networks.

The [TP-Link discovery guide](https://static.tp-link.com/upload/manual/2025/202510/20251023/1910013735_Easy%20Smart%20Configuration%20Utility_UG_1022.pdf#page=13) describes an automatic search when the utility opens and a limit of 30 discovered switches in the documented version.

## If a row appears but login fails

Compare the switch’s displayed IP address and subnet mask with the settings on the computer’s connected adapter. For example, with a mask of 255.255.255.0, a computer on 192.168.1.25 and a switch on 192.168.0.20 are in different subnets.

The [TL-SG108E V2 utility guide](https://static.tp-link.com/resources/document/TL-SG108E_V2_Easy_Smart_Configuration_Utility_UG.pdf#page=13) describes this exact distinction. On a managed network, ask the administrator to confirm the assigned management address before making changes.

## If the login page does open

An explicit password rejection means you reached the login stage. Check the selected unit and use the credentials assigned to it. Do not reset the switch to resolve an uncertain match. That can disrupt the configuration of every connected device.

## After reconnecting

Check the hardware version in the configuration screen. Follow that version’s save instructions before restarting. If you can now manage the switch but two attached devices cannot talk to each other, check [how MTU VLAN pairs each port with the uplink](/guides/tp-link-mtu-vlan).
