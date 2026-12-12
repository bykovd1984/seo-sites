# How to create and check a Zebra 123Scan programming barcode

## Start with one known scanner

Check the label on the scanner and identify the intended host application. If a working unit already has the desired setup, 123Scan can clone settings from it. Otherwise start the configuration wizard and select the target scanner.

Choose one change you can recognize, such as a different beeper volume. Keep the existing interface and data formatting unless the job specifically requires changing them. [Zebra’s DS82 series setup methods](https://docs.zebra.com/us/en/scanners/general/ds8-series/ds82-prg/c-param-desc-123scan-software-tools/c-param-desc-123scan.html)

## Produce the right report

Save the configuration file with the model and date. Choose the **Barcode Report** for a scannable programming symbol. Read the model list and parameter summary on that report. A **Parameter Report** is useful for reviewing values when you need to compare two setups.

## Apply it to a test unit

Scan the programming barcode from paper or a supported screen. A USB download is another option for a connected scanner. Keep configuration sheets separate from inventory labels so another operator cannot apply the settings accidentally. [Zebra 123Scan utility and documentation](https://techdocs.zebra.com/dcs/scanners/123scan/)

## Check what reaches the computer

Open **Data View** and scan a known sample from the job. Compare the entire result, including leading zeroes and any prefix or suffix, with the expected value. Then scan into a test field in the receiving application. If the two disagree, investigate how that field handles input. For product labels, [GS1-128 field separators](/guides/code-128-vs-gs1-128) are particularly easy to overlook.
