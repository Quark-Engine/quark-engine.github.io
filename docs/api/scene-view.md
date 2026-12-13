# Scene View Tools

These functions let a plugin draw in the 3D scene view and react to the mouse
there, which is what an editor tool such as a placement brush or a measuring
tape needs.

## Drawing shapes

`pfnSceneDrawLine`, `pfnSceneDrawWireBox` and `pfnSceneDrawWireSphere` draw
in world space, depth-tested against the scene, in the editor scene view only.
They are not part of the scene and are not saved or shown in the game.

Colors use the packed format of `pfnUiColorPackRgba`. `duration` is in
seconds: `0` draws the shape for one frame, so call the function every frame
from `pfnOnUpdate` to keep it visible. A positive duration keeps the shape
without further calls.

```cpp
static void OnUpdate(SPluginContext* pCtx)
{
    const unsigned int yellow = pCtx->pfnUiColorPackRgba(1.0f, 1.0f, 0.0f, 1.0f);
    pCtx->pfnSceneDrawLine(0.0f, 0.0f, 0.0f, 0.0f, 5.0f, 0.0f, yellow, 0.0f);
    pCtx->pfnSceneDrawWireBox(0.0f, 1.0f, 0.0f, 2.0f, 2.0f, 2.0f, yellow, 0.0f);
    pCtx->pfnSceneDrawWireSphere(0.0f, 3.0f, 0.0f, 1.0f, yellow, 0.0f);
}
```

The host keeps at most 8192 shapes at a time; further calls are ignored until
older shapes expire.

## Mouse ray and picking

`pfnSceneViewGetMouseRay` fills `pOrigin[3]` and `pDirection[3]` with the
world-space ray under the mouse. It returns `false` when the mouse is not over
the scene view or the view is in 2D mode.

`pfnSceneRaycast` finds the nearest mesh hit by a ray. It returns the entity
index and the distance along the normalized direction, or `false` when nothing
is hit.

```cpp
static void DrawSceneTool(SPluginContext* pCtx)
{
    float origin[3];
    float direction[3];
    if (!pCtx->pfnSceneViewGetMouseRay(origin, direction))
    {
        return;
    }

    int entityIndex = -1;
    float distance = 0.0f;
    if (pCtx->pfnSceneRaycast(pCtx->m_pScene, origin, direction, &entityIndex, &distance))
    {
        const float x = origin[0] + direction[0] * distance;
        const float y = origin[1] + direction[1] * distance;
        const float z = origin[2] + direction[2] * distance;
        pCtx->pfnSceneDrawWireSphere(x, y, z, 0.25f, pCtx->pfnUiColorPackRgba(0.2f, 1.0f, 0.4f, 1.0f), 0.0f);
    }
}
```

`pfnSceneViewWorldToScreen` converts a world point to screen coordinates for
the `pfnUiDraw*` functions, for example to put a text label next to an object.
It returns `false` when the point is behind the camera or the view is in 2D
mode.

## Scene view toolbar

A callback registered for `UI_SCENE` with `pfnRegisterUICallback` is drawn at
the top of the scene window, above the scene toolbar. It is the place for tool
buttons and for checking mouse clicks with `pfnUiGetMouseButtonState`.

## Related docs

- [Plugin API](plugins.md)
- [UI System](ui.md)
- [Entities and Components](entities.md)
- [Scene Management](scene.md)
