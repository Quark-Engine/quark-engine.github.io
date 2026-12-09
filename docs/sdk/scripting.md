# Scripting SDK

Gameplay logic in Quark Engine is written in C++ scripts. A script is a class
derived from `IScript` that is attached to an entity through a Script
component. The public declarations are in `include/QuarkEngine/SDK.h`; include
`QuarkEngine/SDK.h` or `QuarkEngine/SDK.hpp` in your script headers.

Scripts are different from [plugins](../api/plugins.md): plugins extend the
editor, while scripts run inside the game, in play mode and in exported builds.

## Creating a script

1. In the asset browser, right-click a folder and choose **New Script**. The
   editor creates `Name.hpp` and `Name.cpp` with every lifecycle callback.
2. Select an entity, add a **Script** component and choose the class.
3. Press **Play**. The editor compiles every `.cpp` file of the project into
   `GameScripts.dll` when the sources have changed, then creates the scripts.

Folders named `build`, `Build`, `.git` and `.script_build` are not compiled.

## A minimal script

```cpp
// Rotator.hpp
#ifndef __ROTATOR_HPP__
#define __ROTATOR_HPP__

#include "QuarkEngine/SDK.h"

class Rotator : public IScript
{
public:
    float m_Speed = 90.0f;

    QUARK_PROPERTIES(QUARK_FIELD(m_Speed))

    void OnUpdate(float deltaTime) override;
};

#endif // __ROTATOR_HPP__
```

```cpp
// Rotator.cpp
#include "Rotator.hpp"

void Rotator::OnUpdate(float deltaTime)
{
    SScriptTransform transform = m_Entity->GetTransform();
    transform.rotation.y += m_Speed * deltaTime;
}

REGISTER_SCRIPT(Rotator)
```

`REGISTER_SCRIPT` must appear once per class, at global scope in a `.cpp` file.
The class name is what the Script component refers to, so it must be unique
in the project and must not be inside a namespace.

## Lifecycle

| Callback | When it runs |
|---|---|
| `OnCreate()` | Once, after the instance is created and its properties are applied. Other scripts may not exist yet. |
| `OnStart()` | Once, after `OnCreate()` has run on every script of the scene. Look up other entities here. |
| `OnFixedUpdate(float fixedDeltaTime)` | Before each physics step, zero to eight times per frame. Apply forces here. |
| Collision and trigger callbacks | During each physics step. See [Physics](physics.md). |
| `OnUpdate(float deltaTime)` | Once per frame. |
| Timers | After `OnUpdate()`. See [Time and Timers](time.md). |
| `OnLateUpdate(float deltaTime)` | Once per frame, after every `OnUpdate()` and timer. Suited to cameras. |
| `OnDestroy()` | At the end of the frame in which the entity was destroyed, when the scene is replaced, or when play mode stops. |
| `OnUIEvent(eventName, actionName)` | When a UI element on the entity raises an event. See [UI and Events](ui-events.md). |

`deltaTime` is the frame time in seconds multiplied by the time scale. The
unscaled frame time is clamped to 0.1 s, so a long hitch never produces a huge
step. Disabled scripts receive no callbacks after `OnCreate()`.

## Properties

Fields listed in `QUARK_PROPERTIES` can be edited in the inspector and are
saved in the scene:

```cpp
class Door : public IScript
{
public:
    float m_OpenAngle = 90.0f;
    bool m_Locked = false;
    SEntityRef m_Key;
    SAssetRef m_OpenSound;

    QUARK_PROPERTIES(QUARK_FIELD(m_OpenAngle), QUARK_FIELD(m_Locked),
                     QUARK_FIELD(m_Key), QUARK_FIELD(m_OpenSound))
};
```

Supported types are `float`, `int`, `bool`, `std::string`, `Vec3`, `Color`,
`SEntityRef` and `SAssetRef`.

Two things are needed for a field to work:

- The inspector finds fields by reading the class's header file. Declare the
  class in a `.h` or `.hpp` file, with the fields as public members. A default
  value written in the declaration becomes the default in the inspector.
- `QUARK_PROPERTIES` generates the functions through which the engine passes
  the saved values to the script before `OnCreate()`. A field shown in the
  inspector but missing from `QUARK_PROPERTIES` may not receive its value; when
  play mode starts the console warns about it, for example
  `Field 'm_Speed' of 'Player' is not listed in QUARK_PROPERTIES`.

`SEntityRef` stores an entity id; resolve it with `Scene::FindEntityById`.
`SAssetRef` stores an asset path, for example a prefab for
`Scene::Instantiate`.

## Helper classes

Scripts talk to the engine through static classes:

| Class | Purpose | Page |
|---|---|---|
| `CScriptEntity` | The entity a script controls | [Entities](entities.md) |
| `Input` | Keyboard, mouse, gamepad and actions | [Input](input.md) |
| `Time` | Frame time, fixed step and time scale | [Time and Timers](time.md) |
| `Scene`, `SceneManager` | Entities, prefabs, scene loading, persistent data | [Scenes](scene.md) |
| `Physics` | Raycasts, overlaps, forces | [Physics](physics.md) |
| `MaterialAPI`, `LightAPI`, `CameraAPI` | Materials, lights and the camera | [Rendering](rendering.md) |
| `UI`, `EventBus` | UI elements and events between scripts | [UI and Events](ui-events.md) |
| `Debug`, `Application`, `Math` | Logging, debug shapes, quitting, math | [Debug and Utilities](debug.md) |

All names live in `quark::script` and are also available at global scope, so
`Input`, `Scene` and `IScript` can be used without a namespace. Short aliases
such as `EntityRef`, `RaycastHit` and `GamepadBtn` are provided as well.

Helpers are safe to call when the engine is not running, for example in unit
tests: they then do nothing and return a neutral value such as `false`, `0` or
`nullptr`. Call them only from the main thread, inside script callbacks.

## Reference documentation

Every type and function of the SDK is documented in `SDK.h` with Doxygen
comments. To generate the HTML reference, run Doxygen from the repository root:

```
doxygen Doxyfile
```

and open `build-docs/html/index.html`.
