# Game View

The Game tab shows the scene through its cameras, as the player will see it.
Its toolbar changes only this view, not the built game.

![Game view with statistics](../images/game-view.png)

| Control | Result |
|---|---|
| **Display** | Which of the eight displays to show |
| **Free Aspect** | Shape or size of the picture |
| **Scale** | Zoom of the picture |
| **Maximize On Play** | Play fills the editor window; Stop brings the panels back |
| **Mute Audio** | Play without sound. Volumes set by scripts stay as they are |
| **Stats** | Rendering statistics over the picture |
| **Gizmos** | Debug shapes and colliders over the picture |

When the panel is too narrow, the options on the right move into the **...**
menu. The editor remembers the size of the picture and the options.

## Size and scale

**Free Aspect** fills the panel. An aspect ratio such as **16:9** keeps the
shape of the picture. **1920x1080** and **1280x720** render exactly this many
pixels, and **Build Window** uses the window size from the build settings. A
picture larger than the panel is scaled down to fit.

Zoom in to look at single pixels: drag **Scale** or turn the mouse wheel over
the picture, and drag with the middle mouse button to move it. During Play the
wheel and the middle button belong to the game, so use the slider and the
scroll bars. Double-click the slider to return to 1x.

## Displays

A Camera and a Canvas have a **Target Display**. The Game tab shows the cameras
and canvases of the chosen display, and the text *No cameras found* when it
has none.

Use a second display to look at the scene from another camera without turning
the first one off. The built game has one window and shows Display 1.

## Statistics

| Line | Meaning |
|---|---|
| **FPS** | Frames per second of the editor and the time of one frame |
| **Draw Calls** | Draw calls of the last frame of the Game view |
| **Saved by batching** | Draw calls avoided by drawing equal meshes together |
| **Vertices** | Vertices sent to the graphics card |
| **Meshes**, **Culled Meshes** | Meshes drawn, and meshes skipped because the camera does not see them |
| **Lights** | Active lights |
| **Entities** | Entities in the scene |
| **Screen** | Size of the picture in pixels and its memory |

The time of scripts, physics and rendering is in the [Profiler](profiler.md).

## Gizmos

The button turns all gizmos on or off, the arrow next to it chooses them:

- **Debug drawing** shows the [debug shapes](../sdk/debug.md) of scripts during Play.
- **Show collision shapes** shows the outlines of 2D and 3D colliders.
