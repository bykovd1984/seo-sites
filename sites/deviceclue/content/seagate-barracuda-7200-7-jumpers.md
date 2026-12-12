# Seagate Barracuda 7200.7 jumper settings for master, slave and cable select

## Which version is on your desk?

The name **Barracuda 7200.7** appears on both parallel and serial ATA drives. A PATA drive has a wide ribbon cable connector. Seagate places the eight-pin jumper block between that connector and the power plug. A SATA data connector is much narrower.

If yours is SATA, stop at the [Seagate 7200.7 SATA installation guide](https://www.seagate.com/staticfiles/support/disc/iguides/sata/100270027h.pdf#page=1). Each drive has its own data link. A second disk in the computer does not make the SATA drive a slave. If the computer sees both disks and you only want to choose which one starts this time, look for a [one-time boot option](/guides/asus-boot-override).

## Match the PATA label to the diagram

| Intended role on the ribbon | Jumper position |
| --- | --- |
| Single drive or master | Bridge 7 and 8 |
| Slave | Remove the jumpers |
| Cable select | Bridge 5 and 6 |

Use the numbered drawing in [Seagate’s PATA jumper table and Figure 1](https://www.seagate.com/staticfiles/support/disc/manuals/ata/100217279nBarr7200.7.pdf#page=29). A photo taken from the opposite side can reverse left and right. Shut down and disconnect power before handling the drive, and photograph the original setting.

## Two drives on one ribbon

With explicit settings, give one drive the master role and the other the slave role. If the computer and cable support cable select, both drives can use that setting and the cable determines their roles. Check the other drive’s own diagram as well.

## The drive now shows only 32 GB

Seagate also depicts a capacity limit on the same block. Compare the jumper with that row before assuming a partition has disappeared. If the disk contains data you need, avoid initializing or formatting it while investigating detection or size.
