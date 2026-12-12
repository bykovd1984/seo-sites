# Can the Yamaha P-145 send both MIDI and piano audio over USB?

## Pick the result before you plug in

If you want to move a late note or change the piano to strings after playing, record MIDI. If you want to send a recording of the P-145’s own voice to a friend, capture audio. A saved MIDI performance can sound different on another device because a different instrument may play it back.

## Connect to the correct jack

Use **USB TO HOST** on the rear of the piano. For a USB-A computer port, Yamaha specifies a Type A to Type B cable shorter than three meters and excludes USB 3.0 cables in the [P-145 owner’s guide, page 8](https://www.maene.nl/media/akeneo_connector/media_files/Y/a/Yamaha_P_145_Manual_ENG_9709.pdf#page=8). Check the current driver requirements for your operating system when setting up USB audio.

## The notes appear but there is no sound

Look at the track type. A MIDI track needs an instrument to play the events. Select a software instrument or route playback to the piano. For a waveform, select the piano as an audio input, arm an audio track and check the meter while playing. [Yamaha’s audio recording guidance](https://manual.yamaha.com/mi/common/computer/en/computer_en_rm_y0_07.htm)

## Why every key sounds twice

A piano can sound locally as you play while the computer sends the same notes back to it. Temporarily turn off MIDI return to the piano and compare a single short note. Yamaha also explains [Local Control and MIDI routing](https://manual.yamaha.com/mi/common/computer/en/computer_en_rm_y0_06.htm). If you turn Local Control off for a session, restore it when you want to play the piano by itself.
