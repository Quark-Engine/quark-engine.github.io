# Console in the Editor

The Console window shows messages from the engine and from scripts. Open it
with **Layout > Console**.

## Toolbar

| Control | Description |
|---|---|
| **Clear** | Removes every message |
| **Collapse** | Shows identical messages as one line with a repeat count |
| **Clear on Play** | Clears the console each time Play starts |
| **Error Pause** | Pauses play mode at the first error |
| **Auto-scroll** | Keeps the list at the newest message; after you scroll up it stays put until you scroll back to the end |
| Filter field | Shows only messages that contain the text |
| **Info**, **Warnings**, **Errors** | Show or hide each level; the number is how many messages of that level there are |
| **...** | **Max Lines** (messages kept, 2000 by default), **Copy All**, **Export Log** to a file |

These settings are saved with the editor preferences.

## Where a message comes from

`Debug::Log`, `LogWarning` and `LogError` record the file and line they are
called from, so you do not pass `__FILE__` or `__LINE__`. Each message from a
script also records its entity, its script, and the callback it ran in, such as
`OnUpdate`, `OnCollisionEnter2D` or a console command.

## Selecting messages

- Click selects a message. Ctrl+click adds or removes one, Shift+click selects a
  range, and Up and Down move the selection.
- Ctrl+A selects every message and Ctrl+C copies the selection.
- Double-click opens the script in the external code editor at the line of the
  call.
- Right-click opens **Copy**, **Select All** and **Open in Editor**.

## Details

Below the list, the selected message is shown in full, followed by:

- its source, such as `Player.OnUpdate()`;
- a button with the entity name, which selects the entity in the Hierarchy;
- a `File.cpp:line` link, which opens the file in the code editor.

The in-game console and the commands scripts add to it are described in
[Console](../sdk/console.md).
