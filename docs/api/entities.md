# Entities and Components

Entity functions are provided by `SPluginContext` and operate on the
host-owned scene. Pass `pCtx->m_pScene` to entity functions. Valid entity indices
are normally in `[0, pCtx->m_EntityCount)`; scene mutations can invalidate or
shift indices.

## Read and update entity state

The API provides `pfnEntityGetName`, `pfnEntityGetPosition`,
`pfnEntityGetRotation`, `pfnEntityGetScale`, and `pfnEntityGetColor` for
queries, and corresponding `pfnEntitySet...` functions for updates.
String results are host-owned; do not free or modify them.

```cpp
const int entityIndex = pCtx->pfnSceneGetSelected(pCtx->m_pScene);
if (entityIndex >= 0)
{
    float x, y, z;
    pCtx->pfnEntityGetPosition(pCtx->m_pScene, entityIndex, &x, &y, &z);
    pCtx->pfnEntitySetPosition(pCtx->m_pScene, entityIndex, x, y + 1.0f, z);
}
```

Color uses four `unsigned char` channels in the `[0, 255]` range. Entity
rotation uses the host's rotation unit.

## Hierarchy

`pfnEntityGetParent` returns a parent index, or `-1` for a root.
`pfnEntitySetParent` reparents while preserving world transform and returns
`false` for invalid indices or a parent that would create a cycle.

```cpp
const int parentIndex = pCtx->pfnEntityGetParent(pCtx->m_pScene, entityIndex);
const bool reparented = pCtx->pfnEntitySetParent(
    pCtx->m_pScene, entityIndex, parentIndex);
(void)reparented;
```

## Components

Plugins can inspect components with `pfnEntityGetComponentCount`,
`pfnEntityGetComponentType`, and `pfnEntityHasComponent`; add, remove, or toggle
them with `pfnEntityAddComponent`, `pfnEntityRemoveComponent`, and
`pfnEntitySetComponentEnabled`.

To make a plugin-defined component constructible after loading a scene or
applying undo, register a factory with `pfnRegisterComponentFactory`. The
factory returns a newly allocated default component instance for the host to
own.

```cpp
static void* CreateExampleComponent()
{
    return new ExampleComponent();
}

static void OnLoad(SPluginContext* pCtx)
{
    pCtx->pfnRegisterComponentFactory(
        pCtx, "ExampleComponent", CreateExampleComponent);
}
```

Built-in component type names cannot be overwritten. There is currently a
lifecycle limitation: `pfnUnregisterComponentFactory` needs a context, but
`pfnOnUnload` does not provide one. Do not retain `SPluginContext*` beyond a
callback to work around this. Until the host provides a context-aware teardown
hook, avoid unloading a plugin that registered component factories.

## Component properties

Any component field that is saved with the scene can be read and changed by
name. Property names are the keys the component writes into `scene.json`, for
example `light_intensity` on `Light`, `color` and `metallic` on `Material`, or
`position` and `scale` on `Transform`. Plugin components expose whatever their
own serialization writes.

List the properties of a component with `pfnComponentGetPropertyCount` and
`pfnComponentGetPropertyName`:

```cpp
const int count = pCtx->pfnComponentGetPropertyCount(pCtx->m_pScene, entityIndex, "Light");
for (int propertyIndex = 0; propertyIndex < count; ++propertyIndex)
{
    pCtx->pfnUiText(pCtx->pfnComponentGetPropertyName(pCtx->m_pScene, entityIndex, "Light", propertyIndex));
}
```

Typed helpers cover the common cases:

| Function | Property kind |
| --- | --- |
| `pfnComponentGetFloat` / `pfnComponentSetFloat` | number or boolean (`0` is false) |
| `pfnComponentGetFloats` / `pfnComponentSetFloats` | array of numbers, such as a position or a color |
| `pfnComponentGetString` / `pfnComponentSetString` | string |
| `pfnComponentGetPropertyJson` / `pfnComponentSetPropertyJson` | any value as JSON text |

```cpp
float intensity = 0.0f;
if (pCtx->pfnComponentGetFloat(pCtx->m_pScene, entityIndex, "Light", "light_intensity", &intensity))
{
    pCtx->pfnComponentSetFloat(pCtx->m_pScene, entityIndex, "Light", "light_intensity", intensity * 2.0f);
}

const float red[4] = { 255.0f, 0.0f, 0.0f, 255.0f };
pCtx->pfnComponentSetFloats(pCtx->m_pScene, entityIndex, "Material", "color", red, 4);
```

A write is accepted only when the property exists and the new value has the
same shape as the current one: a number for a number, an array of the same
length for an array, a string for a string. Numbers are converted to the stored
kind, so `254.6` written to a color channel becomes `255`. For an object value,
`pfnComponentSetPropertyJson` may pass only the members to change. The
component applies its own limits after the write; for example `metallic` is
clamped to `[0, 1]`. If the component rejects the value, nothing changes and the
function returns `false`.

After a successful write the host refreshes what depends on the value: a
`Transform` write drops the stored matrix override and reports
`PLUGIN_EVENT_TRANSFORM_CHANGED`, a `Mesh` write reloads the model, and a
`Material` write reloads the textures.

`pfnComponentGetFloats` returns the array length, or `-1` when the property is
not an array of numbers. Pass a null buffer to ask for the length only. Strings
returned by the getters are thread-local copies that the next call overwrites.

Wrap writes in `pfnSceneBeginCommand` and `pfnSceneEndCommand` to make them
undoable; see [Scene Management](scene.md).

## Tags

Use `pfnEntityGetTagCount`, `pfnEntityGetTag`, and `pfnEntityHasTag` to query
tags. `pfnEntityAddTag` and `pfnEntityRemoveTag` mutate them. Tag strings
returned by the host must not be freed or modified.

## Selected entity

`pCtx->m_pSelected` is a pointer to the selected entity index and can be null.
Alternatively, use the multi-selection functions in
[Scene Management](scene.md).

```cpp
if (pCtx->m_pSelected != nullptr && *pCtx->m_pSelected >= 0)
{
    const int entityIndex = *pCtx->m_pSelected;
    const char* pName = pCtx->pfnEntityGetName(pCtx->m_pScene, entityIndex);
    (void)pName;
}
```

## Related docs

- [Plugin API](plugins.md)
- [Plugin Lifecycle](lifecycle.md)
- [UI System](ui.md)
- [Scene Management](scene.md)
- [Scene View Tools](scene-view.md)
