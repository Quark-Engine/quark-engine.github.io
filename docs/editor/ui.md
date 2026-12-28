# UI Controls

Create controls in **Create > UI**. They are placed on a Canvas; the editor adds
one when the scene has none.

UI reacts to the mouse, the keyboard and the gamepad in Play mode and in the
built game. In edit mode the Game view only shows it.

The **Target Display** of a Canvas chooses the display it is drawn on. The
[Game view](game-view.md) shows one display at a time, the built game shows
Display 1.

![Input Field and an open Dropdown](../images/ui-controls.png)

## Input Field

A field for text typed by the player.

| Setting | Result |
|---|---|
| **Text Component** | Text element that shows the value |
| **Placeholder** | Element shown while the field is empty |
| **Text** | Start value |
| **Character Limit** | Largest number of characters; 0 means no limit |
| **Content Type** | Which characters the field accepts |
| **Line Type** | One line, or several lines where Enter submits or starts a new line |
| **Caret Blink Rate**, **Caret Width**, **Custom Caret Color** | Look of the text cursor |
| **Selection Color** | Color behind the selected text |
| **Read Only** | The text can be selected and copied but not changed |

| Content type | Accepts |
|---|---|
| **Standard** | Any text |
| **Integer Number** | Digits and a minus at the start |
| **Decimal Number** | The same and one decimal point |
| **Alphanumeric** | Latin letters and digits |
| **Name** | Text without digits; words start with a capital letter |
| **Email Address** | Characters allowed in an address and one `@` |
| **Password** | Any text, shown as `*` |
| **PIN** | Digits, shown as `*` |

Click a field to edit it. The first click selects the whole text; drag or hold
Shift to select a part and double-click to select a word.

| Key | Result |
|---|---|
| Ctrl+A, Ctrl+C, Ctrl+X, Ctrl+V | Select all, copy, cut, paste |
| Ctrl+Left, Ctrl+Right | Move by words |
| Ctrl+Backspace, Ctrl+Delete | Delete a word |
| Home, End | Start and end of the line |
| Enter | Submits the value and ends editing |
| Esc | Restores the value from before editing |

A password cannot be copied.

## Dropdown

A list with one selected option. **Options** holds the texts and the optional
sprites, **Value** is the index of the selected option.

The open list is made from the **Template** child, which is hidden in the scene.
Select **Template** or one of its children to see and edit it:

- **Item** is one row. It is repeated for every option.
- **Item Label** shows the text of the option, **Item Checkmark** marks the
  selected one.
- The height of **Template** is the largest height of the list. A longer list
  scrolls.

The list opens above the control when there is no room below. To show sprites, add
an Image to the item and to the control and set **Item Image** and
**Caption Image**.

## Gamepad and keyboard

| Action | Keyboard | Gamepad |
|---|---|---|
| Move the selection | Arrow keys | D-pad, left stick |
| Press the selected element | Enter, Space | A |
| Cancel | Esc | B |

Cancel closes an open list and raises the **Cancel** event of an Event Trigger on
the selected element.

Set **First Selected** of the Canvas to the element that is selected when the
menu opens. Scroll views scroll to the selected element.

**Navigation** of a control chooses the next element: **Automatic** finds the
nearest one, **Explicit** uses the elements you set.

Scripts read and change controls with the [UI functions](../sdk/ui-events.md).
