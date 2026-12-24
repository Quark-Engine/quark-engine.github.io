# Plugin API

Plugins add windows, menu items and tools to the editor. A plugin is a dynamic
library: `.dll` on Windows, `.so` on Linux, and `.dylib` on macOS. It describes
itself with an `SPlugin` object and exports it with `QUARK_PLUGIN`. All
declarations are in one header, `plugins/plugin.h`, and nothing has to be
linked.

## Quick start

A build of the engine contains the header and an example, so its source code is
not needed:

| Path | What it is |
|---|---|
| `toolchain/SDK/include/plugins/plugin.h` | The plugin API |
| `toolchain/SDK/plugins/ExamplePlugin` | The source of an example plugin |
| `plugins` | The folder from which the editor loads plugins |

Build the example from the folder of the engine. On Windows the compiler is
included; it is unpacked when the engine starts for the first time:

```bat
set PATH=%CD%\toolchain\windows\devkit\bin;%PATH%
g++ -std=c++20 -O2 -shared -static -I toolchain/SDK/include toolchain/SDK/plugins/ExamplePlugin/plugin.cpp -o plugins/ExamplePlugin.dll
```

On Linux:

```sh
mkdir -p plugins
g++ -std=c++20 -O2 -shared -fPIC -I toolchain/SDK/include toolchain/SDK/plugins/ExamplePlugin/plugin.cpp -o plugins/ExamplePlugin.so
```

On macOS use `clang++` with the same options and the name `ExamplePlugin.dylib`.

Start the editor and open a project: the **Object Grid** window appears next to
the Console. The example also has a `CMakeLists.txt` for your own project; set
`QUARK_SDK_DIR` to the `toolchain/SDK` folder if you move the example elsewhere.

### What the example shows

The example places copies of a model in a grid. It covers what most tools need:

- a window with controls that can be closed (`pfnUiBeginEx`);
- an item in the **Edit** menu that opens it again (`pfnRegisterUICallback`);
- a reaction to the selected object (`PLUGIN_EVENT_ENTITY_SELECTED`);
- a preview in the scene view (`pfnSceneDrawWireBox`);
- creating objects as one step of Undo (`pfnSceneBeginCommand`).

## Minimal plugin

```cpp
#include "plugins/plugin.h"

static void OnLoad(SPluginContext* pCtx)
{
    (void)pCtx;
}

static void OnUnload()
{
}

static void OnUpdate(SPluginContext* pCtx)
{
    (void)pCtx;
}

static void OnDrawUI(SPluginContext* pCtx)
{
    if (pCtx->pfnUiBegin("Example Plugin"))
    {
        pCtx->pfnUiText("Hello from the plugin.");
    }
    pCtx->pfnUiEnd();
}

static SPlugin s_Plugin =
{
    "Example Plugin",
    "1.0.0",
    OnLoad,
    OnUnload,
    OnUpdate,
    OnDrawUI
};

QUARK_PLUGIN(s_Plugin)
```

`QUARK_PLUGIN` exports the functions the engine looks for: `GetPlugin()`, which
returns the descriptor, and `GetPluginApiVersion()`. Use it once, at file scope.
The descriptor and its strings must stay valid while the library is loaded, so
give them static storage. Provide every callback, even an empty one.

## Plugin descriptor

```cpp
struct SPlugin
{
    const char* m_pName;
    const char* m_pVersion;
    void (*pfnOnLoad)(SPluginContext* pCtx);
    void (*pfnOnUnload)();
    void (*pfnOnUpdate)(SPluginContext* pCtx);
    void (*pfnOnDrawUI)(SPluginContext* pCtx);
};
```

- `m_pName` and `m_pVersion` are static, null-terminated strings.
- `pfnOnLoad` runs after the library is loaded and receives the host context.
- `pfnOnUnload` runs before the library is unloaded; it does not receive a context.
- `pfnOnUpdate` runs during the host's simulation update.
- `pfnOnDrawUI` runs during the host's UI pass.

See [Plugin Lifecycle](lifecycle.md) for callback timing and cleanup details.

## Host context

`SPluginContext` supplies frame state and host functions for UI, entities,
components, assets, scene operations, events, and editor integration. Pass the
provided `m_pScene` and `m_pAssets` handles to API functions that require them.

The context is host-owned and must not be retained after a callback returns.
Use its current value on each callback. `m_DeltaTime` is elapsed time in seconds;
`m_EntityCount` is the current entity count; `m_pSelected` may be null and should be
checked before dereferencing.

```cpp
void OnUpdate(SPluginContext* pCtx)
{
    if (pCtx->m_pSelected != nullptr && *pCtx->m_pSelected >= 0)
    {
        const int selected = *pCtx->m_pSelected;
        const char* pName = pCtx->pfnEntityGetName(pCtx->m_pScene, selected);
        (void)pName;
    }
}
```

## Extending the editor

Plugins can register callbacks for editor UI regions with
`pfnRegisterUICallback`, subscribe to scene/editor events with
`pfnRegisterEventCallback`, and register custom component factories with
`pfnRegisterComponentFactory`. These registrations should generally happen in
`pfnOnLoad`. Registered UI and event callbacks are removed by the host when the
plugin is unloaded. Note that
`pfnOnUnload` does not receive a context, while
`pfnUnregisterComponentFactory` requires one; the current API has no direct way
to unregister a component factory from that callback. Avoid unloading a plugin
that has registered component factories until this lifecycle limitation is
addressed.

The API also exposes scene commands (`pfnSceneBeginCommand` and
`pfnSceneEndCommand`) so grouped scene edits can participate in undo/redo.
Use the feature-specific pages for signatures and examples:

- [Plugin Lifecycle and Events](lifecycle.md)
- [UI System](ui.md)
- [Scene Management](scene.md)
- [Entities and Components](entities.md)

## API version

`plugins/plugin.h` has a version, and a plugin remembers the one it was built
with. The engine checks it before it runs any code of the plugin.

| Plugin | Result |
|---|---|
| Same major version, same or smaller minor version | Loaded |
| Same major version, larger minor version | Rejected: the plugin may use functions this engine does not have |
| Another major version | Rejected |
| No version: built before version 1.0 of the API | Rejected: rebuild it |

The minor version is raised when functions are added, so plugins keep working in
newer versions of the engine. The major version is raised when existing
functions change, and then plugins have to be rebuilt.

`PLUGIN_API_VERSION_MAJOR` and `PLUGIN_API_VERSION_MINOR` contain the version of
the header. The current version is 1.0.

Plugins written before this check need one change: replace the `GetPlugin()`
function with `QUARK_PLUGIN(s_Plugin)` and build again.

## When a plugin does not load

**Edit > Preferences > Plugins** lists every plugin. Under one that was not
loaded there is the reason; the Console and `engine_log.txt` contain it too.

| Message | What to do |
|---|---|
| The plugin was built for an older version of the engine | Build it again with the `plugin.h` of this version |
| The plugin needs a newer version of the engine | Update the engine, or build the plugin with the header of this version |
| This file is not a plugin | Check that `QUARK_PLUGIN` is used; remove other libraries from the `plugins` folder |
| Could not load the library | The file is damaged, was built for another system, or needs a library that is missing. On Windows build with `-static` |

To replace a plugin without restarting the editor, turn it off in this list,
build it, and turn it on again. While a plugin is on, Windows does not allow its
file to be overwritten.

A plugin can also be a folder inside `plugins` with the library, `icon.png` and
`meta.txt` with a line `description=...`. The plugin manager of the project hub
shows the icon and the description. Put only one library in the folder: the
first one found is loaded.

Start the engine with `--no-plugins` to skip all plugins, or with
`--plugins-dir <path>` to load them from another folder.
