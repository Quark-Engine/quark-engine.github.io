# Project Templates

A template is a ready project that the hub copies into a new folder. Press
**+ Create Project** in the hub, pick a template on the left, enter a name and
press **Create**.

![Create Project window](../images/create-project.png)

| Template | What is inside |
|---|---|
| **Empty 3D** | A scene for 3D: a camera, a directional light and a cube |
| **Empty 2D** | A scene for 2D: an orthographic camera |
| **2D Platformer** | A side view level with a jumping character, coins, a coin counter and parallax |
| **2D Top-Down** | A map with a walking character, walls, trees and crates that can be pushed |

The project is created only in a new or an empty folder, so an existing project
cannot be overwritten.

## Controls of the samples

| Action | Keyboard | Gamepad |
|---|---|---|
| Move | A/D or arrows; W/S as well in the top-down sample | Left stick |
| Jump (platformer) | Space; hold it to jump higher | A |
| Run (top-down) | Left Shift | Press the left stick |

`Jump` and `Sprint` are input actions, so their keys can be changed without
editing the scripts. Movement uses `Input::GetAxis`. See
[Input](../sdk/input.md).

## Scripts of the samples

| Script | What it does |
|---|---|
| `PlayerController` | Moves the character with a Rigidbody 2D and switches its animations |
| `CameraFollow` | Follows the target smoothly inside the given bounds |
| `Coin`, `CoinCounter` | A coin sends an event when it is picked up, the counter shows the sum |
| `Parallax` | Moves the background slower than the camera |
| `DepthSorting` | Draws objects that stand lower on the map over the ones behind them |

Speeds, jump height and camera bounds are fields of these scripts, so you can
change them in the Inspector.

## Make your own template

Templates are folders in `assets/templates` next to the editor:

```
assets/templates/my_template/
  template.json
  preview.png
  project/
    scene.json
    resources/
```

1. Create a folder. Templates are sorted by the name of the folder.
2. Copy your project into `project`. Leave out `Build`, `.script_build` and the
   script libraries, such as `GameScripts.dll`: the editor builds them again.
3. Add `template.json`:

```json
{
    "name": "My Template",
    "description": "What the template is for",
    "mode": "2D"
}
```

4. Add `preview.png`, an image of 480x270 pixels. It is optional.

`mode` is `2D` or `3D`. It sets the project settings when the template has no
project file of its own. If there is one, its settings are kept, and only the
name of the product changes.

Open **Create Project** again to see the new template.
