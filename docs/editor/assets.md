# Assets

## Find an asset

Type a name in the field at the top of the Assets window, or choose a type in
the list next to it. The search looks through the whole project, including
folders inside folders. To look only in the open folder, press its name after
**Search in**.

| Search | Finds |
|---|---|
| `tree` | Files and folders with `tree` in the name |
| `t:material` | Materials |
| `t:texture tree` | Images with `tree` in the name |
| `t:wav` | Files with the extension `.wav` |
| `"jump sound"` | Names with this text, including the space |

- The types are `image` (also `texture` and `sprite`), `model` (also `mesh`),
  `material`, `prefab`, `scene`, `script`, `animation`, `audio` (also `sound`),
  `font`, `meta` and `folder`. The beginning of a type is enough: `t:mat`.
- Several words must all match. Letter case does not matter for English letters.
- In the list view the folder of each found file is shown in gray.
- **X** clears the search. Opening a folder clears the search and the type.

## Previews

Models and materials are drawn as small pictures in the grid view, materials also
in the list view. The **View** button switches between the two. Pictures appear
one after another, so a folder with many models opens without waiting for all of
them. A model that cannot be loaded keeps the cube icon.

![Materials in the grid view](../images/assets-previews.png)

## Move and rename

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

### Paths in scripts

Paths written as text in C++ code are not changed. The Console shows a warning
with the file and line for each of them, so you can correct the path yourself.

### Limits

- Renaming a script file does not rename the class inside it.
- Textures that a `.fbx` or `.glb` file refers to by path are not updated. Keep
  them next to the model and move the whole folder.
- Moving an asset cannot be undone with **Ctrl+Z**. Move it back instead: the
  references are updated again.

## Animations of a model

Select a `.gltf`, `.glb` or `.fbx` model: **Animations** in the Inspector lists
its animations and creates clips and an Animator Controller from them. See
[Characters with a skeleton](animator.md#characters-with-a-skeleton).

**Rig** says how animations of other models play on this one, see
[Humanoid characters](animator.md#humanoid-characters).

## Where an asset is used

Select an asset: **Dependencies** in the Inspector lists the files that use it
under **Used in**. Click a file from `resources` to open its folder and select
it. The list is made from saved files, so save the scene to see its latest
changes.
