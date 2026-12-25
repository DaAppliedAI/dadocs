# DaDocs 0.1.0-dev.1

DaDocs is a document editor for developers working with paginated rich text. The example lets you change a paragraph, inspect its neighbours and reopen the document.

The [entry file](main.tsx) provides the browser example. The text editor turns a change into an operation on a specific block. DaDocs and DaSlides share the rich text and page engines. The browser host checks document identity and revision before it saves the change. Use the [root instructions](../../README.md) to build and run it with Node 24. The [test procedure](../../docs/capability.md) describes the synthetic fixture, access assumptions and failure checks.

Da Environment integration remains unverified. The standalone edition uses local browser storage.

Aly Dawlad · Da Applied AI Lab · [MIT](../../LICENSE)
