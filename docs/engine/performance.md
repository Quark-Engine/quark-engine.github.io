# Performance Internals

These systems keep the editor and games fast without any setup. Knowing how
they work helps when you profile a project or clear a cache.

## Shader cache

Compiled shaders are saved to disk, so the second start of the editor or a
game skips shader compilation. The cache is used by the Direct3D 11,
Direct3D 12 and Vulkan renderers and lives in the system temporary folder:

```
%TEMP%\QuarkCore\shader-cache\
```

Each entry is keyed by the renderer, the shader compiler version, the shader
stage, the entry point and the source; changing any of them compiles the
shader again. Entries carry a checksum and are written to a temporary file
that is renamed when complete, so a crash or two running programs cannot leave
a broken entry behind. A damaged entry is ignored and compiled again. Deleting
the folder is always safe.

## Lazy textures

Scanning the project lists every texture in `resources`, but an image is read
from disk only the first time something uses it: a material, a sprite, a
Tilemap or an inspector preview. Projects with many images open faster and use
less memory, because textures that the open scene never shows are never
loaded.

## Tilemap rendering

A Tilemap keeps the geometry of its tiles in chunks of 16 x 16 cells, one
batch per tileset:

- Painting or erasing a cell rebuilds only the chunks around it, so large maps
  stay smooth while you paint.
- Changing tilesets, Cell Size, Color or animated tiles rebuilds the whole
  map once.
- Moving the Tilemap rebuilds nothing; the chunks are drawn with the entity's
  transform.
- Only cells that use an animated sprite are updated every frame.

Geometry of a Tilemap that is not drawn for 120 frames is freed.

## 2D draw order

Sprites, Tilemaps and particle systems are collected into one list each frame
and sorted by sorting layer, Order in Layer and distance (see
[Sprites](../sdk/sprites.md#draw-order)). World matrices are computed once
per entity per frame, so deep hierarchies cost no more than flat ones, and the
list is sorted by small keys instead of whole draw items.

## Undo history

Every undo step stores the scene one entity at a time. Entities that did not
change share their stored data with the previous step, so a step in a large
scene costs memory only for what changed.

The inspector, the transform gizmo, the Tilemap brush and renaming or
reparenting in the Hierarchy record which entities they are about to edit.
The next undo step then saves only those entities and their children, which
keeps undo instant even in scenes with thousands of entities. Other actions,
such as deleting entities or applying prefabs, save the whole scene.

**Preferences > Undo history limit** sets how many steps are kept, from 10 to
500.
