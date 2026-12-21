# Quark Engine

A modern 3D engine with a scene editor, component system, and full customization freedom.

## Links

- [GitHub](https://github.com/Quark-Engine/QuarkEngine)
- [Download build](https://github.com/Quark-Engine/QuarkEngine/actions)

## Contents

- [Plugin API](api/plugins.md) — Build plugins with `SPlugin`, `SPluginContext`, and `GetPlugin()`
- [Plugin lifecycle](api/lifecycle.md) — Lifecycle callbacks, events, and unload behavior
- [UI System](api/ui.md) — Plugin windows, widgets, menus, and editor UI regions
- [Scene Management](api/scene.md) — Scene, selection, asset, and undo-command functions
- [Entities and Components](api/entities.md) — Entity, hierarchy, component, and tag APIs
- [Scene View Tools](api/scene-view.md) — Draw in the scene view and pick with the mouse

## Scripting SDK

- [Scripting SDK](sdk/scripting.md) — Write gameplay scripts with `IScript`, properties, and the script lifecycle
- [Entities](sdk/entities.md) — Transform, hierarchy, tags, and access to other scripts
- [Input](sdk/input.md) — Keyboard, mouse, gamepads, and input actions
- [Time and Timers](sdk/time.md) — Frame time, time scale, and delayed calls
- [Scenes](sdk/scene.md) — Spawning, destroying, scene loading, and persistent data
- [Physics](sdk/physics.md) — Raycasts, overlaps, rigidbodies, and collision callbacks
- [Rendering](sdk/rendering.md) — Materials, lights, and the camera
- [UI and Events](sdk/ui-events.md) — UI elements and the event bus
- [Debug and Utilities](sdk/debug.md) — Logging, debug shapes, and math helpers
- [Sprites](sdk/sprites.md) — Sprite Renderer, sliced sheets, and the 2D draw order
- [Tilemaps](sdk/tilemaps.md) — Painting, rotating, flipping, and animating tiles from scripts
- [Animation](sdk/animation.md) — Driving the Animator from scripts: parameters, clips, and transitions
- [Console](sdk/console.md) — The in-game console, custom commands, and console variables

## Editor

- [Tilemaps](editor/tilemaps.md) — Tile palette, brush keys, Rule Tiles, and animated tiles
- [Animator](editor/animator.md) — Clips from sprite sheets, parameters, transitions, and the Scene view preview
- [Console](editor/console.md) — Log filters, message sources, and selecting messages

## Engine Internals

- [Performance](engine/performance.md) — Shader cache, lazy textures, tilemap chunks, 2D sorting, and undo history