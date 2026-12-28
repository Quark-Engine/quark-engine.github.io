# 2D Lighting

**Light 2D** components light sprites and Tilemaps: a torch in a cave, a
flashlight, a night with moonlight. Scenes without a Light 2D look as before.

![A night scene with a global light, two point lights and shadows](../images/lighting-2d.png)

## The first light

1. Choose **Create > 2D Object > Light 2D > Global** in the Hierarchy. This is
   the base brightness of the scene.
2. Lower its **Intensity**, for example to 0.3.
3. Create a **Point** light and move it where the light should be.

As soon as the scene has a Light 2D, everything that no light reaches is black.
That is why almost every scene needs a global light. The Inspector of a light
reminds you when there is none.

## Light 2D

| Setting | Description |
|---|---|
| **Light Type** | **Global** lights the whole scene, **Point** a circle, **Spot** a cone along the green axis of the entity, **Directional** the whole scene like the sun |
| **Color** | Color of the light |
| **Intensity** | Brightness; above 1 the sprites become brighter than their image |
| **Radius** | **Inner**: distance with full light. **Outer**: distance where the light ends |
| **Angle** | The same for the cone of a spot light, in degrees |
| **Falloff** | 0 is a wide glow, 1 is a small bright core |
| **Target Sorting Layers** | Layers that the light changes |

Lights add up: a red and a green light give yellow where they meet. The scale of
the entity does not change the radius.

With **Target Sorting Layers** a light can change only the background, or only
the characters. Every combination of layers and lights is drawn separately, so
use the same layers in lights where you can.

Turn off **Receives 2D Light** in a Sprite Renderer or Tilemap to always draw it
with full brightness, for example for a lamp, a fire or an icon. Particles, UI
and the background color of the camera are not changed by 2D lights. For a night
scene also choose a dark background color.

## Shadows

A light draws shadows of the entities that have a **Shadow Caster 2D**. Add it
to walls, boxes and characters.

| Setting | Description |
|---|---|
| **Shadow Shape** | **Renderer** uses the outline of the sprite or of the painted tiles, **Collider** the 2D colliders of the entity |
| **Self Shadows** | The shadow also covers the entity itself |

Shadows are sharp next to the object and become softer farther away.

The outline of an image is its rectangle. For another shape add a Box, Circle or
Tilemap Collider 2D and choose **Collider**.

Point, spot and directional lights have their own shadow settings:

| Setting | Description |
|---|---|
| **Shadows** | Turns the shadows of the light on or off |
| **Shadow Strength** | Darkness of the shadow |
| **Shadow Softness** | Blur of its edges |
| **Shadow Length** | Only for directional lights: how far the shadow reaches, in units |

Global lights have no shadows.

## Sun and moon

A **Directional** light has the same brightness everywhere, like a global light,
but its shadows are parallel. Rotate the entity to change the direction: the
light follows the green axis, and arrows in the Scene view show it. The position
of the entity does not matter.

**Shadow Length** depends on the game. In a game with a view from above use a
small value, such as the height of the objects: 1 at noon, 5 in the evening. In a
platformer use a large value, so that the shadow of a roof reaches the ground.
The second half of the shadow fades out smoothly.

In a platformer the shadows also fall on the front of the ground, because the
ground is lit like any other image. To keep it clean, put the ground on its own
Sorting Layer, turn this layer off in **Target Sorting Layers** of the sun, and
light the layer with a **Global** light.

## Animation and scripts

The Animation window can animate **Intensity**, the outer radius, the color and
the enabled state of a Light 2D. Scripts use the
[Light2D](../sdk/lighting-2d.md) class.
