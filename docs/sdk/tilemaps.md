# Tilemaps

`Tilemap` paints, reads and animates the cells of an entity's Tilemap
component. Every function takes the entity first; calls on entities without a
Tilemap are ignored and getters return defaults.

```cpp
const Vec2i cell = Tilemap::WorldToCell(m_Level, hitPoint);
if (Tilemap::HasTile(m_Level, cell))
{
    Tilemap::ClearTile(m_Level, cell);
}
Tilemap::SetRuleTile(m_Level, { 4, 2 }, "Ground");
```

Cells are counted from the Tilemap origin: cell `(0, 0)` spans one Cell Size up
and to the right of it. Changes are drawn, and collide through a Tilemap
Collider 2D, from the next frame on.

## Painting

| Function | Description |
|---|---|
| `SetTile(pEntity, cell, sprite, tileset = 0)` | Paints a sprite from a tileset |
| `SetTile(pEntity, cell, sprite, tileset, quarterTurns, flipX = false, flipY = false)` | Paints a rotated or flipped sprite |
| `SetRuleTile(pEntity, cell, ruleTile)` | Paints a Rule Tile by index |
| `SetRuleTile(pEntity, cell, name)` | Paints a Rule Tile by name |
| `ClearTile(pEntity, cell)` | Removes the tile from a cell |
| `ClearAllTiles(pEntity)` | Removes every tile |

Sprites are counted from the top left of the sliced tileset image, tilesets in
the order of the Tilemap inspector. The painting functions return `true` when
the cell changed: painting the same tile again returns `false`, and so does an
unknown tileset or Rule Tile.

A Rule Tile picks its sprite from its neighbors, and painting or clearing a
cell updates the Rule Tiles around it.

## Rotation and flips

```cpp
Tilemap::SetTile(m_Level, { 5, 2 }, 3, 0, 1, true);
Tilemap::SetTileTransform(m_Level, { 6, 2 }, -1);
```

`quarterTurns` turns the sprite counter-clockwise; negative values turn it
clockwise. `flipX` and `flipY` mirror the sprite before it is turned.

| Function | Description |
|---|---|
| `SetTileTransform(pEntity, cell, quarterTurns, flipX = false, flipY = false)` | Rotates or flips the sprite already in a cell |
| `GetTileRotation(pEntity, cell)` | Counter-clockwise quarter turns, `0` to `3`, or `-1` for an empty cell |
| `IsTileFlippedX(pEntity, cell)` | Whether the sprite is mirrored horizontally |
| `IsTileFlippedY(pEntity, cell)` | Whether the sprite is mirrored vertically |

`SetTileTransform` replaces the whole transform, so pass every flip you want to
keep. It returns `false` for an empty cell and for a Rule Tile, whose rules
choose the rotation.

## Animated tiles

An animated tile makes every cell painted with a sprite play other sprites. The
sprite that starts the animation is the one you paint; the cells keep their
rotation and flips.

```cpp
Tilemap::SetAnimatedTile(m_Level, 8, 4, 6.0f);
Tilemap::SetAnimatedTile(m_Level, 12, std::vector<int>{ 12, 13, 12, 14 }, 8.0f);
```

The first form plays `frameCount` sprites from `sprite` on, in sheet order. The
second plays a list of sprites of the same tileset in any order; the list does
not have to include `sprite`.

| Function | Description |
|---|---|
| `SetAnimatedTile(pEntity, sprite, frameCount, framesPerSecond, tileset = 0)` | Plays the next sprites of the sheet |
| `SetAnimatedTile(pEntity, sprite, frames, framesPerSecond, tileset = 0)` | Plays a list of sprites |
| `ClearAnimatedTile(pEntity, sprite, tileset = 0)` | Stops the animation that starts with a sprite |
| `GetAnimatedTileCount(pEntity)` | Number of animated tiles |

Setting an animation for a sprite that already has one replaces it. Animations
have at most 256 frames and play at 0.1 to 120 frames per second; other values
are clamped. Write the list as `std::vector<int>{ ... }`: a braced list with a
single number picks the `frameCount` form.

## Reading cells

| Function | Description |
|---|---|
| `HasTile(pEntity, cell)` | Whether the cell is painted |
| `GetSprite(pEntity, cell)` | Drawn sprite, or `-1`; for a Rule Tile, the sprite its rules chose |
| `GetTileset(pEntity, cell)` | Tileset of the drawn sprite, or `-1` |
| `GetRuleTile(pEntity, cell)` | Rule Tile index, or `-1` for an empty cell or a plain tile |
| `FindRuleTile(pEntity, name)` | Rule Tile index by name, or `-1` |
| `GetTileCount(pEntity)` | Number of painted cells |
| `GetCellBounds(pEntity, outMin, outSize)` | Smallest rectangle with every painted cell; `false` when there are none |

## Coordinates

| Function | Description |
|---|---|
| `WorldToCell(pEntity, position)` | Cell that contains a world position; depth is ignored |
| `GetCellCenterWorld(pEntity, cell)` | World position of the center of a cell |

Both follow the entity's transform, so a moved, rotated or scaled Tilemap still
maps positions to the right cells.
