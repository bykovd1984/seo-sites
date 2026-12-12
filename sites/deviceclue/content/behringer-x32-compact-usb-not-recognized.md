# Behringer X32 Compact does not recognize a USB drive

A flash drive and a laptop can both use USB on the **X32 Compact**, but they connect to different parts of the console. Check where the stick is plugged in before changing its format or replacing it. [Behringer X32 Compact user manual, recorder section](https://qed-productions.com/downloads/behringer/behringer-x32-compact-user-manual.pdf#page=33)

## Check the connection

Connect the USB stick to the port beside the main display, then open the USB recorder page. Give the console time to read the drive. If you need to reconnect it, first make sure the console has finished reading or writing and no recording is in progress. The X32 Compact product description identifies this port as the connection for recording a board mix or storing show data. [Behringer X32 Compact product information](https://behringer.com/de/products/0603-AAB)

## Check the file system

On a computer, inspect the drive's file-system properties. The manual's recorder procedure specifies FAT12, FAT16 or FAT32. If the drive uses another format, copy anything you need from it before changing the format. Formatting erases the files on that drive.

After copying files, [eject the stick safely from Windows](/guides/windows-safe-usb-removal). Try a second compatible USB stick if one is available. If one stick works and the other does not, check the nonworking stick on a computer and compare its format. A successful test with another drive narrows the issue but does not establish a fault in either device.

## Separate the two USB functions

The recorder port and a rear USB audio expansion card serve different tasks. A computer connection through the card does not confirm that a flash drive is readable by the top-panel recorder. Check the manual for the card installed in your console when [troubleshooting computer audio](/guides/behringer-x32-computer-audio). [Behringer X-USB interface](https://www.behringer.com/en/products/0606-ABV)

## If no compatible drive appears

Note the console model, firmware version, drive format and the exact message or screen behavior. Check whether known-working drives also fail and contact Behringer support with those details. Save your show data through an available supported method before any maintenance that changes console settings.
