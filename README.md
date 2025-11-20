# Copy With File Path (TypeScript)

This extension copies the selected text (or whole file if no selection) and adds a clearly marked file path _above_ the text. It is configurable and written in TypeScript.

## Features

- Copy selected text + file path in one clipboard payload
- Configurable path type: `relative`, `absolute`, or `both`
- Configurable markers used to delimit the path block
- Default keybindings provided (can be overridden by the user)

## Usage

1. Open this folder in VS Code and run `npm install` to get dev dependencies.
2. Compile with:

```bash
npm run compile
```

3. Run the extension in Extension Development Host with `F5`.
4. In the Dev Host, open a file, select some text, press **Cmd/Ctrl+Shift+C** to copy.
5. Paste to see the payload.

## Settings

You can change settings in `settings.json` or via **Preferences → Settings**:

- `copyWithPath.pathType` - `relative | absolute | both` (default: `relative`)
- `copyWithPath.markerStart` - string (default `:::FILE_PATH_START:::`)
- `copyWithPath.markerEnd` - string (default `:::FILE_PATH_END:::`)

## Keybinding

The extension ships with a default keybinding (`Cmd/Ctrl+Shift+C`). Users can override or remove it in **Keyboard Shortcuts**.

## Packaging

To package your extension for distribution:

```bash
vsce package
```

--- NOTES ---

- This setup uses `tsc` to compile TypeScript to the `out/` folder. No webpack bundling is used.
- Make sure to run `npm install --save-dev typescript @types/node @types/vscode` before compiling if you didn't already.
