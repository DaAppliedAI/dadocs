# Developing DaDocs

[Build and run](../README.md) · [Source entry](../apps/dadocs/main.tsx) · [Capabilities](capability.md) · [Validation](../lab/README.md)

The text editor turns a change into an operation on a specific block. DaDocs and DaSlides share the rich text and page engines. The browser host checks document identity and revision before it saves the change.

## Follow the example

1. Open Garden notes. Read the paragraph starting with “Plants need water.” Notice the two headings below it, Saturday and Sunday.
2. Double-click the first paragraph. Put the cursor after “first.” and add a space followed by “Water on Sunday.” Click outside the paragraph.
3. Reload the document. Read the end of the opening paragraph, then check that Saturday, Sunday and the instruction to move the watering cans are still there.

![Garden notes with a new watering reminder and the two weekend headings.](2.png)

## Recover a saved change

Open the same URL in a fresh profile. The original paragraph appears without the added sentence. Return to the original profile to find the edited text.

## Edit the guide

The [source articles](content/) and their navigation metadata travel with this project. The shared reader consumes the stable section IDs. The instructions above work directly on GitHub.

## Other projects

[DaSlides](https://github.com/DaAppliedAI/daslides) · [DaSheets](https://github.com/DaAppliedAI/dasheets) · [DaDesk](https://github.com/DaAppliedAI/dadesk)
