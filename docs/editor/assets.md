# Moving and renaming assets

Rename an asset with **F2** or from its right-click menu. Move it by dragging it
onto a folder in the list, in the folder tree or in the path above the list.
Folders are renamed and moved the same way. A new name without an extension keeps
the old extension.

The editor updates everything that uses the asset:

- scenes and prefabs, including the open scene and its Undo history;
- animations and Animator Controllers;
- materials, `.obj` and `.gltf` models;
- `#include` lines in scripts;
- the start scene and the icon in the build settings.

The status bar shows how many files were changed. Assets cannot be moved in Play
Mode.

Move and rename assets in the editor, not in the file manager. When a file is moved outside the
editor, its references are not updated.

## Paths in scripts

Paths written as text in C++ code are not changed. The Console shows a warning
with the file and line for each of them, so you can correct the path yourself.

## Limits

- Renaming a script file does not rename the class inside it.
- Textures that a `.fbx` or `.glb` file refers to by path are not updated. Keep
  them next to the model and move the whole folder.
- Moving an asset cannot be undone with **Ctrl+Z**. Move it back instead: the
  references are updated again.

## Where an asset is used

Select an asset: **Dependencies** in the Inspector lists the files that use it
under **Used in**. Click a file from `resources` to open its folder and select
it. The list is made from saved files, so save the scene to see its latest
changes.
