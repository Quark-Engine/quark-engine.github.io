# Console in the Editor

The Console window shows messages from the engine and from scripts. Open it
with **Layout > Console**.

![Console with a selected error](../images/console.png)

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

## Errors in scripts

When scripts do not compile, the console has one message for every error and
warning, with the file and line. Double-click it to open that line.

An exception or a crash in a script shows the functions that led to it, the
last one first:

```
Access violation writing address 0x0 (null pointer) in OnUpdate
  at Inventory::Add(int) (scripts/Inventory.cpp:42)
  at Player::OnUpdate(float) (scripts/Player.cpp:18)
The script is disabled until Play mode restarts.
```

Select the message and click a line of the stack to open it in the code editor.
Messages of `Debug::LogError` have a stack too.

After a crash the script is turned off until the next Play, because its data may
be damaged. The other scripts keep running.

Stacks are available in the editor on Windows and Linux. On macOS the message
has no stack.

The in-game console and the commands scripts add to it are described in
[Console](../sdk/console.md).
