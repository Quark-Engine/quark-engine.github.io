# Particles in the Editor

A **Particle System** component emits small images: fire, smoke, rain, sparks.
Its settings are split into modules. A module with a checkbox works only while
the checkbox is on.

## Preview without Play

Select an entity with a Particle System and the effect plays in the Scene view.
Particle Systems on its children play together with it, so select the parent to
see a whole effect. The **Particle Effect** panel controls the preview:

| Control | Result |
|---|---|
| **Play**, **Pause** | Runs or freezes the effect |
| **Restart** | Starts the effect again with new random values |
| **Stop** | Removes the particles until you press **Play** |
| **Playback Speed** | Speed of the preview, 0–10; the game is not changed |
| **Playback Time** | Drag to move through the effect; the preview is paused |

While the preview is paused, a change in the Inspector shows at once at the same
moment of the effect. Pause on a frame you want to tune, then edit the curves.

The preview changes nothing in the scene and stops when you press Play.

![Preview of a fire in the Scene view](../images/particles.png)

## Change over lifetime

These modules change a particle from its birth to its death:

| Module | Setting | Result |
|---|---|---|
| **Color over Lifetime** | **Color** | Gradient multiplied with the start color |
| **Size over Lifetime** | **Size** | Curve multiplied with the start size |
| **Velocity over Lifetime** | **Speed Modifier** | Curve multiplied with the speed |

**Speed Modifier** scales the whole movement: start speed, gravity and
**Linear** velocity. At 0 the particle stands still.

### Curves

The left side of a curve is the birth of the particle, the right side is its
death. A curve has up to 8 points.

| Action | How |
|---|---|
| Add a point | Click an empty place |
| Move a point | Drag it |
| Remove a point | Right-click it |
| Use a ready shape | **Presets** |

- **Multiplier** is the value at the top of the curve. Set it to 3 to let
  particles grow to three times their start size.
- **Smooth** draws a smooth curve through the points instead of straight lines.
  It never goes above or below the points around it.

Scripts can change the same curves, see [Particles](../sdk/particles.md).
