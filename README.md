# Copy With File Path (VS Code extension)


This small extension provides a command **Copy With File Path** which copies the current selection (or full file if nothing is selected) and places a clearly marked relative file path *above* the text.


Format copied to clipboard:


```
:::FILE_PATH_START:::
src/utils/logger.ts
:::FILE_PATH_END:::


console.log('Hello world');
```


## Usage
- Open the folder in VS Code (the folder containing `package.json` and `extension.js`).
- Press `F5` to open an Extension Development Host and try the command.
- Shortcut: `Cmd+Shift+C` (macOS) or `Ctrl+Shift+C` (Windows/Linux).


## Installation
To install locally for development:
1. Open the extension folder in VS Code
2. Press `F5` to run in the Extension Development Host


To package and install permanently, you can use `vsce` (not required for development):


```
npm i -g vsce
vsce package
```


Then install the generated `.vsix` file from the Extensions view in VS Code.


--- NOTES ---
- This implementation uses JavaScript for simplicity.
- It intentionally **does not override** the default copy command. It registers a separate command bound to `Cmd/Ctrl+Shift+C`.
- If you want the command to always include absolute path as well, that can be added.


Enjoy! If you want, I can also:
- Convert this to TypeScript
- Add an option to include both relative + absolute path
- Add configurable markers or formatting via `package.json` configuration