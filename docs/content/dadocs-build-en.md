# Run DaDocs from source

Use Node 24, npm and a local HTTP server. The commands below use Python 3 to serve the build.

## Build and test {#build}

This checkout includes the packages needed for the sample. The build writes the editor to dist/dadocs. Run these commands from the repository root.

~~~sh
npm ci --ignore-scripts
npm run check
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

## Verify the result {#verify}

Open `http://127.0.0.1:8080/dadocs/` and [try the example](#dadocs.start.en). Leave the server running until you finish. Press Control and C together to stop it.

## Change the example {#edit}

Start in `apps/dadocs/main.tsx`. The text editor turns a change into an operation on a specific block. DaDocs and DaSlides share the rich text and page engines. The browser host checks document identity and revision before it saves the change. Run the checks again after a change. Use a fresh browser profile for the initial state.
