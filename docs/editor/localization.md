# Localization

Open **Layout > Localization** to edit the texts of the game in several
languages. Each row is a key, each column is a language.

1. Press **Add Language** and choose a language, or type its code.
2. Type a name such as `menu.play` in **New key** and press **Add Key**.
3. Fill the cells. Empty cells are highlighted.

Right-click a key to copy or delete it. Right-click the header of a language to
delete the language.

![Localization window](../images/localization.png)

## Text components

Choose a key in the **Localization Key** field of a Text component. The
component then shows the text of the table, and its own text cannot be edited.
A key that is not in the table is shown in red.

**Preview** in the Localization window switches the language in the editor.

## Language of the game

The game starts in the language of the system when the table has it, and in the
first language of the table otherwise. A text without a translation is shown in
the first language. Switch the language [from a script](../sdk/localization.md).

## File

The table is saved in `resources/localization.csv`. It opens in any spreadsheet
program:

```csv
key,en,de
menu.play,Play,Spielen
hud.score,Score: {0},Punkte: {0}
```

The editor loads the file again when another program changes it.
