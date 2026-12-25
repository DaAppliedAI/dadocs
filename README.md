![DaDocs · Research preview. A blue bookmark marks a Spring Market invitation where an agent suggests a shorter sentence.](lab/media/banner.png)

*Edit and rename a document locally. The agent suggestions in the poster illustrate the design.*

# DaDocs

DaDocs is a document editor for developers working with paginated rich text. The example lets you change a paragraph, inspect its neighbours and reopen the document.

[Source version 0.1.0](https://github.com/DaAppliedAI/dadocs/releases/tag/v0.1.0) · [Version DOI · 10.5281/zenodo.25620107](https://doi.org/10.5281/zenodo.25620107) · [Capabilities](docs/capability.md) · [Lab records](lab/records.json) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

[Application checks](https://github.com/DaAppliedAI/dadocs/actions/workflows/app-check.yml) · [Lab preflight](https://github.com/DaAppliedAI/dadocs/actions/workflows/lab-check.yml) · [Checksums](https://github.com/DaAppliedAI/dadocs/releases/download/v0.1.0/SHA256SUMS) · [Posters](lab/media/)

## Build locally

Use Node.js 24, npm and Python 3. The development build uses a desktop browser and its local storage. The sample needs no account, model key or paid service. Installation downloads dependencies from npm. After the build you can work offline.

From the repository root, run the following commands.

~~~sh
npm ci --ignore-scripts
npm run check
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

Open [the local DaDocs example](http://127.0.0.1:8080/dadocs/) in a fresh browser profile. Keep the address and port the same when reopening a file.

## Add a reminder to the opening paragraph

1. Open Garden notes. Read the paragraph starting with “Plants need water.” Notice the two headings below it, Saturday and Sunday.
2. Double-click the first paragraph. Put the cursor after “first.” and add a space followed by “Water on Sunday.” Click outside the paragraph.
3. Reload the document. Read the end of the opening paragraph, then check that Saturday, Sunday and the instruction to move the watering cans are still there.

**Expected result.** The opening paragraph kept “Water on Sunday.” after reload. The Saturday heading and the instruction to move the watering cans were still present.

![Garden notes with a new watering reminder and the two weekend headings.](docs/2.png)

## How the example works

The text editor turns a change into an operation on a specific block. DaDocs and DaSlides share the rich text and page engines. The browser host checks document identity and revision before it saves the change.

The [application entry](apps/dadocs/main.tsx) sets up the example. Inspect the [implementation notes](apps/dadocs/README.md), [tests](tests/) and [technical guide](docs/README.md) to adapt it.

**Compatibility.** The browser example is standalone. Da Environment is the host for integrated applications. Compatibility with a released host build has yet to be tested. This repository does not install a macOS app.

**Limits and recovery.** Open the same URL in a fresh profile. The original paragraph appears without the added sentence. Return to the original profile to find the edited text. Changes stay in the current browser profile. Use a temporary profile for a clean test. Stop the server with Control-C. To remove the example, discard that test profile and the cloned project after preserving any work you need.

## People and reuse

Project contributor and software author · [Aly Dawlad](https://github.com/alydawlad) (@alydawlad)  
Publisher · [Da Applied AI Lab](https://daappliedai.org)  
Maintainers · [DaAppliedAI](https://github.com/DaAppliedAI)

See [citation details](CITATION.cff), [credits and licences](THIRD_PARTY_NOTICES.md), [security reporting](SECURITY.md) and [changes](CHANGELOG.md).

Related projects · [DaSlides](https://github.com/DaAppliedAI/daslides) · [DaSheets](https://github.com/DaAppliedAI/dasheets) · [DaDesk](https://github.com/DaAppliedAI/dadesk)
