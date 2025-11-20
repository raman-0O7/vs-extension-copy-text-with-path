const vscode = require('vscode');


/**
* @param {vscode.ExtensionContext} context
*/

function activate(context) {
  const disposable = vscode.commands.registerCommand('copyWithPath.copy', async function () {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage('No active editor to copy from.');
      return;
    }


    const doc = editor.document;


    // Get selected text or full document if no selection
    let text = '';
    const selection = editor.selection;
    if (selection && !selection.isEmpty) {
      text = doc.getText(selection);
    } else {
      text = doc.getText();
    }


    // Compute relative path if workspace available, otherwise fallback to full path
    let relPath = '';
    try {
      relPath = vscode.workspace.asRelativePath(doc.uri, false);
      // If asRelativePath returns the input unchanged and there are no workspace folders, fallback
      if ((!vscode.workspace.workspaceFolders || vscode.workspace.workspaceFolders.length === 0) && relPath === doc.uri.fsPath) {
        relPath = doc.uri.fsPath;
      }
    } catch (e) {
      relPath = doc.uri.fsPath;
    }
    // Build payload with clear markers (as requested)
    const payload = [
      ':::FILE_PATH_START:::',
      relPath,
      ':::FILE_PATH_END:::',
      '', // blank line
      text
    ].join('\n');


    try {
      await vscode.env.clipboard.writeText(payload);
      // Optional: show a subtle notification
      vscode.window.setStatusBarMessage('Copied with file path', 2000);
    } catch (err) {
      vscode.window.showErrorMessage('Failed to write to clipboard: ' + String(err));
    }
  });


  context.subscriptions.push(disposable);
}
function deactivate() { }


module.exports = {
  activate,
  deactivate
};