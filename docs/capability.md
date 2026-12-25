# DaDocs capability checks

**Objective.** Add a reminder to the opening paragraph. Check the result with a synthetic fixture and repeat it after reloading. This is an implementation check for 0.1.0-dev.1. It makes no claim about user outcomes.

## Revise one paragraph in place

`revise-a-paragraph` · A volunteer coordinator

**Starting point.** Open Garden notes. Read the paragraph starting with “Plants need water.” Notice the two headings below it, Saturday and Sunday.

**Check.** Double-click the first paragraph. Put the cursor after “first.” and add a space followed by “Water on Sunday.” Click outside the paragraph. Reload the document. Read the end of the opening paragraph, then check that Saturday, Sunday and the instruction to move the watering cans are still there.

**Expected result.** The opening paragraph kept “Water on Sunday.” after reload. The Saturday heading and the instruction to move the watering cans were still present.

The sample stays in this browser profile. This walkthrough covers a local paragraph edit. It does not demonstrate collaborative editing or document import.

## Rename a document without changing the text

`rename-a-document` · A volunteer coordinator

**Starting point.** Select the document title at the top left.

**Check.** Compare the renamed title and the paragraph under Saturday after reloading.

**Expected result.** Type “East Gate · Saturday”, press Enter and reload. The new title appears above the original Garden notes heading.

The title identifies the sample in the editor. It does not rename a file on the Mac.

## Reopen a saved edit

`reopen-local-edit` · A person editing a local sample

**Starting point.** One editable sample, a known value, a working browser storage area and a second value to save.

**Check.** Record the file ID, update one value and finish editing. Reload from the same origin and profile. Compare the ID, edited value and a neighbouring value. Repeat on a fresh profile and verify that the original sample opens.

**Expected result.** The same file opens with the changed value and the other sample content intact.

A different browser profile or origin has its own storage. Removing the site data discards the local copy. No remote synchronisation is implied.

## Reproduce the result

Use the [build instructions](../README.md) and inspect the [fixture](../apps/dadocs/main.tsx). The desktop browser can read and write its local storage. No account or external service is required after installation. The interface under test is the browser edition. There is no verified Da Environment host version.

1. Open Garden notes. Read the paragraph starting with “Plants need water.” Notice the two headings below it, Saturday and Sunday.
2. Double-click the first paragraph. Put the cursor after “first.” and add a space followed by “Water on Sunday.” Click outside the paragraph.
3. Reload the document. Read the end of the opening paragraph, then check that Saturday, Sunday and the instruction to move the watering cans are still there.

**Observed on macOS 27.0.1, arm64, Chromium, Node 24.18.1 and npm 11.16.0.** The opening paragraph kept “Water on Sunday.” after reload. The Saturday heading and the instruction to move the watering cans were still present.

**Failure and recovery.** Open the same URL in a fresh profile. The original paragraph appears without the added sentence. Return to the original profile to find the edited text. A fresh profile isolates the fixture. Keep the original profile to return to its earlier state. The test covers a single local origin and provides no cross-device portability guarantee.

## Shared implementation

The three editors implement the same task, `reopen-local-edit`. DaDesk reads the title and routes to the provider. It does not implement the editor write itself.

| Provider | Fixture ID | Observed result |
| --- | --- | --- |
| [DaSlides](https://github.com/DaAppliedAI/daslides) | garden-slides | After a reload, slide 1 kept “Ask which beds get the morning sun.” Presenting from slide 2 opened “Where to plant”. |
| [DaDocs](https://github.com/DaAppliedAI/dadocs) | garden-doc | The opening paragraph kept “Water on Sunday.” after reload. The Saturday heading and the instruction to move the watering cans were still present. |
| [DaSheets](https://github.com/DaAppliedAI/dasheets) | garden-sheet | Changing B2 from 3 to 6 recalculated B4 from 7 to 10 and E4 from 47 to 62. After reloading, B4 still used =SUM(B2:B3). |

See [the Lab manifest](../lab/records.json) for the version and provider relationships. The [shared package inventory](../shared.json) records source digests. Treat a change in those digests as a reason to test each affected provider.
