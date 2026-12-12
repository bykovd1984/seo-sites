# Why do parentheses disappear when scanning GS1-128 barcodes?

## Look at the characters below the bars

Suppose part of a label reads **(17)270630(10)LOT7**. The identifier **17** introduces an expiration date in year, month, day order. The identifier **10** introduces a batch or lot number. The human-readable text helps you separate the fields by eye. [GS1 identifier table](https://ref.gs1.org/standards/genspecs/17.1.0/#page=129)

A plain text field might show **1727063010LOT7**. The digits for both identifiers are present. The [GS1 explanation of the brackets](https://support.gs1.org/support/solutions/articles/43000734297/) confirms that those punctuation marks are outside the encoded data.

## What makes the symbol GS1-128?

A regular Code 128 label can carry a string of digits. In GS1-128 the first function character after the start tells the reader to interpret the contents according to GS1 rules. Typing parentheses into an ordinary Code 128 generator cannot create that structure. [GS1-128 symbol format](https://support.gs1.org/support/solutions/articles/43000734455/)

## What if the lot comes first?

The date has six digits. The lot can vary in length. When another field follows a short lot number, the parser needs a boundary. GS1 describes how [FNC1 separates fields of this kind](https://support.gs1.org/support/solutions/articles/43000734196-what-is-the-function-1-character-fnc1-and-what-is-it-used-for-). A separator can be invisible in an ordinary text box.

## Check the scanner and the receiving field

Use a sample label with known values. Compare the output in a utility such as [Zebra 123Scan Data View](/guides/zebra-123scan-programming-barcode) with the fields the inventory application actually saved. If the date has been appended to the lot, check the label encoding and separator handling before adding punctuation by hand.
