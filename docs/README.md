# Quark Engine

A modern 3D engine with a scene editor, component system, and full customization freedom.

![The editor](images/editor.png)

## Links

- [GitHub](https://github.com/Quark-Engine/QuarkEngine)
- [Download](https://github.com/Quark-Engine/QuarkEngine/releases)

## Contents

- [Plugin API](api/plugins.md) — Building a plugin, the example, API versions, and loading errors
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
- [Saving the Game](sdk/saving.md) — Save slots, values of scripts and loading
- [Physics](sdk/physics.md) — Raycasts, overlaps, rigidbodies, and collision callbacks
- [Rendering](sdk/rendering.md) — Materials, lights, and the camera
- [UI](sdk/ui-events.md) — UI elements, input fields, dropdowns, and their callbacks
- [Localization](sdk/localization.md) — Switching the language and reading translated texts
- [Signals and Events](sdk/signals.md) — Telling other scripts that something happened
- [Tweens](sdk/tweens.md) — Smooth movement, fades, and other animations from code
- [Math and Random](sdk/math.md) — Interpolation, rotations, noise, and random numbers with a seed
- [Screen and Cursor](sdk/screen.md) — Resolution, window mode, and the mouse cursor
- [Debug and Utilities](sdk/debug.md) — Logging, debug shapes, text in the world, profiler samples, and script errors
- [Dear ImGui](sdk/imgui.md) — Debug windows drawn by scripts
- [Sprites](sdk/sprites.md) — Sprite Renderer, sliced sheets, and the 2D draw order
- [2D Lighting](sdk/lighting-2d.md) — Lights and shadows of a 2D scene
- [Particles](sdk/particles.md) — Playing effects and changing color, size, and speed over lifetime
- [Tilemaps](sdk/tilemaps.md) — Painting, rotating, flipping, and animating tiles from scripts
- [Pathfinding](sdk/pathfinding.md) — Shortest paths over a Tilemap or a grid
- [Animation](sdk/animation.md) — Driving the Animator from scripts: parameters, states, layers, and events
- [Console](sdk/console.md) — The in-game console, custom commands, and console variables
- [Recipes](sdk/recipes.md) — Ready scripts: movement, shooting, menus, loading screen, saving

## Editor

- [Project Templates](editor/templates.md) — Sample projects and how to add your own templates
- [Game View](editor/game-view.md) — Displays, size and scale, statistics, and gizmos
- [Hierarchy](editor/hierarchy.md) — Searching by name, tag, and component
- [Inspector](editor/inspector.md) — Copying, pasting, and resetting components
- [Assets](editor/assets.md) — Searching, previews, moving and renaming, finding where assets are used
- [Tilemaps](editor/tilemaps.md) — Tile palette, brush keys, Rule Tiles, and animated tiles
- [2D Lighting](editor/lighting-2d.md) — Global, point, and spot lights, and shadows of sprites and tiles
- [UI Controls](editor/ui.md) — Input fields, dropdowns, and gamepad navigation
- [Localization](editor/localization.md) — Texts of the game in several languages
- [Particles](editor/particles.md) — Preview without Play and curves over lifetime
- [Animator](editor/animator.md) — Animation clips, controllers, states, transitions, and layers
- [Console](editor/console.md) — Log filters, message sources, and script errors
- [Profiler](editor/profiler.md) — Time of every frame, call hierarchy, and timeline
- [Building for Android](editor/android.md) — Android tools, APK signing, and Build & Run

## Engine Internals

- [Performance](engine/performance.md) — Shader cache, lazy textures, tilemap chunks, 2D sorting, and undo history