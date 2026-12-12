# Do you need to eject a USB drive in Windows 11?

## Find the right drive before ejecting

Open File Explorer and note the drive name and letter. A card reader and a backup disk may both appear as USB storage. Finish any transfers, save your work and close files on the drive.

Select **Safely Remove Hardware and Eject Media** in the notification area. Check the hidden icons if necessary. Choose the matching device and wait for Windows to confirm removal. [Microsoft’s eject instructions](https://support.microsoft.com/en-us/windows/hardware/safely-remove-hardware-in-windows)

## Check which policy applies

1. Right-click Start and open **Disk Management**.
2. Locate the drive using its letter, label and capacity. Right-click the disk label in the lower pane and choose **Properties**.
3. Inspect **Policies** without changing the selection.

Microsoft made **Quick removal** the default starting with Windows 10 version 1809. A particular drive may still use the other policy. See [Microsoft’s external storage policy explanation](https://learn.microsoft.com/en-US/windows/client-management/client-tools/change-default-removal-policy-external-storage-media).

## Why a finished copy can still need ejecting

Under **Better performance**, Windows can hold writes in a cache. Ejecting gives the system a chance to finish those operations. Quick removal limits that caching, but interrupting an active backup can still leave an incomplete file.

## Windows says the drive is in use

Check for an editor, media player, backup task or another copy window still using the drive. Close it and retry. If you cannot identify the task, save open work and shut Windows down fully before disconnecting. A drive that fails to appear on another device may have a [file system that device cannot read](/guides/behringer-x32-compact-usb-not-recognized).
