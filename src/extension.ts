import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
	const disposable = vscode.commands.registerCommand(
		"copyWithPath.copy",
		async () => {
			const editor = vscode.window.activeTextEditor;
			if (!editor) {
				vscode.window.showInformationMessage("No active editor to copy from.");
				return;
			}

			const doc = editor.document;
			const selection = editor.selection;

			let text = "";
			if (selection && !selection.isEmpty) {
				text = doc.getText(selection);
			} else {
				text = doc.getText();
			}

			const config = vscode.workspace.getConfiguration("copyWithPath");
			const pathType = config.get<string>("pathType", "relative");
			const markerStart = config.get<string>(
				"markerStart",
				":::FILE_PATH_START:::"
			);
			const markerEnd = config.get<string>("markerEnd", ":::FILE_PATH_END:::");

			const absolutePath = doc.uri.fsPath;
			let relPath = absolutePath;
			try {
				relPath = vscode.workspace.asRelativePath(doc.uri, false);
				if (
					!vscode.workspace.workspaceFolders ||
					vscode.workspace.workspaceFolders.length === 0
				) {
					relPath = absolutePath; // fallback when no workspace
				}
			} catch (e) {
				relPath = absolutePath;
			}

			let pathBlock = "";
			if (pathType === "relative") {
				pathBlock = relPath;
			} else if (pathType === "absolute") {
				pathBlock = absolutePath;
			} else {
				// both
				pathBlock = `${relPath} (${absolutePath})`;
			}

			const payload = `${markerStart}
${pathBlock}
${markerEnd}

${text}`;

			try {
				await vscode.env.clipboard.writeText(payload);
				vscode.window.setStatusBarMessage("Copied with file path", 2000);
			} catch (err) {
				vscode.window.showErrorMessage(
					"Failed to write to clipboard: " + String(err)
				);
			}
		}
	);

	context.subscriptions.push(disposable);
}

export function deactivate() {}
