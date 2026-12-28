# Profiler

The Profiler shows where the time of a frame goes. Open it with
**Layout > Profiler**. It records while the window is open and **Record** is on,
in Play mode and in edit mode, and keeps the last 300 frames.

![Profiler window](../images/profiler.png)

## Find a slow frame

1. Press Play and let the game run until it slows down.
2. Click the high bar on the CPU chart. Recording stops and the game pauses.
3. Look at the calls of that frame in **Hierarchy** or **Timeline**.

Drag over the chart or use the arrow buttons to move between frames. Press
**Last Frame** to return to the newest one and **Record** to continue recording.

## CPU chart

Each bar is a frame, split by category. Point at a bar to see the exact times;
click a category to hide it.

| Category | Time spent on |
|---|---|
| **Scripts** | Script callbacks, timers and tweens |
| **Rendering** | Drawing the scene, shadows, bloom and post-processing |
| **Physics** | 3D and 2D physics steps |
| **Animation** | Animators |
| **UI** | Canvas elements |
| **Editor** | Editor windows and the Scene view; a built game does not have them |
| **Present** | Showing the frame, including the wait for the graphics card and VSync |
| **Others** | Everything else, such as audio and particles |

The chart fits usual frames. A much longer frame reaches the top edge; its real
time is in the tooltip.

A high **Present** with a low rest means that the processor waits: for VSync, or
for the graphics card when the frame rate is low.

## Hierarchy

| Column | Meaning |
|---|---|
| **Total %** | Share of the frame, with everything called inside |
| **Self %** | The same without the calls inside |
| **Calls** | Number of calls in the frame |
| **Time (ms)**, **Self (ms)** | The same times in milliseconds |

Calls with the same name are added together: `Enemy: OnUpdate` with 60 calls is
the time of all 60 enemies. Click a column to sort, type in the search field to
find a call by name.

## Timeline

The timeline shows calls in the order they ran. Scroll to zoom, drag to move and
double-click to show the whole frame.

## Other tabs

- **Rendering** — draw calls, triangles and culled meshes
- **Memory** — memory of the editor process and of the graphics card
- **Threads** — load of the worker threads

## Measure parts of a script

Every callback of a script is measured. To see what is slow inside it, add
[samples](../sdk/debug.md#profiler-samples).

The Profiler measures the processor only and works in the editor. The editor
itself takes time too, so check the final frame rate in a built game.
