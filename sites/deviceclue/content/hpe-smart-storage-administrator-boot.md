# How to open HPE Smart Storage Administrator at startup

The offline version of **HPE Smart Storage Administrator (SSA)** lets you inspect a controller and its drives before the operating system starts. For a DL360 Gen9 with working Intelligent Provisioning, check the built-in startup option before looking for separate boot media. [HPE DL360 Gen9 user guide](https://support.hpe.com/hpesc/public/api/document/c04441974?v=1775138520000#page=26)

## Plan the restart

Opening the offline tool involves restarting the server. Arrange a maintenance window with the people who use its services, save the work in progress and follow the server's normal shutdown procedure. If you connect through iLO, use the remote console to watch the startup screen and send the key when the prompt appears.

## Use F10 and the maintenance menu

Start the server and press **F10** when prompted during startup. In Intelligent Provisioning, choose the maintenance area and open **HPE Smart Storage Administrator**. HPE documents **Perform Maintenance → HPE Smart Storage Administrator** for the DL380e Gen8. Labels and available options can differ on other generations. [HPE DL380e Gen8 service guide](https://support.hpe.com/hpesc/public/api/document/c03413095?v=1681980532000#page=76)

## If F10 does not open the tool

Confirm the server model and check whether Intelligent Provisioning is enabled and installed. On systems where it is disabled, HPE notes that F10 cannot launch it. Consult the model's maintenance documentation or server administrator before changing firmware settings. [HPE guidance on a disabled provisioning environment](https://support.hpe.com/hpesc/public/docDisplay?docId=sf000109658en_us&docLocale=en_US)

Some models have another startup shortcut. The DL380e Gen8 guide documents **F5** when its Smart Array controller is recognized during POST. Do not assume that shortcut applies to every HPE server.

## Inspect the configuration

Identify the controller and the physical and logical drives displayed by SSA. Note any status messages before discussing a repair with your storage administrator. Configuration actions such as deleting or recreating a logical drive change the storage setup, so establish the backup and recovery plan before making changes.
