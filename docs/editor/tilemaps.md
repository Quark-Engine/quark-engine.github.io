# Tilemaps in the Editor

A Tilemap draws a grid of sprites from sliced images called tilesets. Add one
with **Create > 2D Object > Tilemap**, or add the Tilemap component to any
entity. Add a **Tilemap Collider 2D** to make the painted cells solid.

## Tilesets

Slice an image in the Assets panel, then press **Add Tileset** in the Tilemap
inspector and pick it. A Tilemap can use several tilesets; the palette shows
one at a time, picked in its combo box. **Remove Tileset** removes the tileset
shown in the palette together with its tiles.

**Cell Size** sets the size of one cell in world units, **Color** tints every
tile, and **Sorting Layer** with **Order in Layer** place the Tilemap among
sprites and particles.

## Painting

Pick a sprite in the **Tile Palette**, then a tool:

| Tool | Description |
|---|---|
| **Paint** | Paints the cells under the cursor; hold Shift to erase |
| **Box** | Fills a rectangle; hold Shift to erase |
| **Fill** | Fills the connected area under the cursor; hold Shift to erase it |
| **Erase** | Erases cells |
| **Pick** | Picks the tile under the cursor into the palette |

Press Esc in the Scene view to stop painting. A stroke is one undo step.

![Tile Palette in the Inspector and a level in the Scene view](../images/tilemap-palette.png)

## Rotating and flipping tiles

**Rot L**, **Rot R**, **Flip X** and **Flip Y** under the palette turn and
mirror the selected sprite; the preview and the palette show the result. While
the cursor is over the Scene view:

| Key | Action |
|---|---|
| `[` | Rotate 90° counter-clockwise |
| `]` | Rotate 90° clockwise |
| Shift + `[` | Flip horizontally |
| Shift + `]` | Flip vertically |

Flips follow the screen, so Flip X always mirrors left to right, however the
sprite is turned. Rule Tiles choose their own rotation and ignore these keys.

## Rule Tiles

A Rule Tile picks its sprite from its neighbors, so walls and ground get their
edges and corners without painting each one. Press **Add Rule Tile**, give it a
name and a **Default Sprite**, then add rules with **Add Rule**.

Each rule has a 3x3 grid of neighbors and the sprite it draws. Click a
neighbor to cycle it:

- empty: any neighbor;
- `+`: the same Rule Tile;
- `x`: anything else.

Rules are checked from the top and the first match wins; the arrows move a rule
up or down. Rule sprites can be rotated and flipped like palette sprites.

### 3x3 templates

**3x3 Template...** generates the rules from a block of the tileset. Pick its
top left tile: the block holds the four corners, the four edges and the center.

Turn on **Inner corners** when the tileset has a 2x2 block right of the 3x3
block. Each of its tiles is the corner of a hole in that spot: the top left
tile is drawn where only the bottom right neighbor is missing, and so on. The
template places the center rule last, after the edges and inner corners.

## Animated tiles

Open **Animated Tiles** in the Tilemap inspector and press **Add Animated
Tile**. Every cell painted with the row's first sprite plays the animation;
rotated and flipped cells keep their transform.

- By default the animation plays the next sprites of the sheet: set the number
  of **frames** and the **fps**.
- Turn on **Custom frames** to play any sprites of the first sprite's tileset,
  in any order. Click a frame to change it, press **+** to add one, and
  right-click a frame to remove it.

Animations play in the Scene view while you edit and in the game. Scripts can
change them too: see [Tilemaps](../sdk/tilemaps.md).
