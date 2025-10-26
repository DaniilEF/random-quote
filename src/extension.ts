import * as vscode from 'vscode';

import {Quote, quotes} from './quotes';

let statusBarItem: vscode.StatusBarItem;
let quoteInterval: NodeJS.Timeout|undefined;

export function activate(context: vscode.ExtensionContext) {
  console.log('Random Quote extension is now active!');

  statusBarItem =
      vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusBarItem.tooltip = 'Click to show random quote';
  statusBarItem.command = 'random-quote.showQuote';

  let showQuoteCommand =
      vscode.commands.registerCommand('random-quote.showQuote', () => {
        showRandomQuote();
      });

  let toggleStatusBarCommand =
      vscode.commands.registerCommand('random-quote.toggleStatusBar', () => {
        if (statusBarItem.text === '') {
          updateStatusBarQuote();
          vscode.window.showInformationMessage('Status bar quotes enabled');
        } else {
          statusBarItem.text = '';
          vscode.window.showInformationMessage('Status bar quotes disabled');
        }
      });

  const config = vscode.workspace.getConfiguration('randomQuote');
  if (config.get('showOnStartup', true)) {
    setTimeout(() => {
      showRandomQuote();
    }, 3000);
  }
  startStatusBarQuotes();

  context.subscriptions.push(
      showQuoteCommand, toggleStatusBarCommand, statusBarItem, {
        dispose: () => {
          if (quoteInterval) {
            clearInterval(quoteInterval);
          }
        }
      });

  statusBarItem.show();
}

function showRandomQuote(): void {
  const quote = getRandomQuote();
  const message = `**${quote.text}**\n\n— ${quote.author}`;

  vscode.window.showInformationMessage(message, 'Show Another', 'Copy Quote')
      .then(selection => {
        if (selection === 'Show Another') {
          showRandomQuote();
        } else if (selection === 'Copy Quote') {
          vscode.env.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
          vscode.window.showInformationMessage('Quote copied to clipboard!');
        }
      });
}

function getRandomQuote(): Quote {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function startStatusBarQuotes(): void {
  updateStatusBarQuote();

  const config = vscode.workspace.getConfiguration('randomQuote');
  const intervalMinutes = config.get('quoteInterval', 60);

  quoteInterval = setInterval(() => {
    updateStatusBarQuote();
  }, intervalMinutes * 60 * 1000);
}

function updateStatusBarQuote(): void {
  const quote = getRandomQuote();
  let displayText = quote.text;

  if (displayText.length > 50) {
    displayText = displayText.substring(0, 47) + '...';
  }

  statusBarItem.text = `$(quote) ${displayText}`;
}

export function deactivate() {
  if (quoteInterval) {
    clearInterval(quoteInterval);
  }
}
