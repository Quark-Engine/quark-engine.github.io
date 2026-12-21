# Debug and Utilities

## Logging

```cpp
Debug::Log("Player spawned");
Debug::LogWarning("Health below zero, clamping");
Debug::LogError("Prefab not found: " + m_Prefab.m_Path);
```

Messages appear in the editor's [Console](../editor/console.md) with their
severity, the file and line of the call, and the entity, script and callback
they came from. In a built game they also appear in the in-game
[Console](console.md).

## Debug shapes

Debug shapes visualize rays, ranges and areas while you develop:

```cpp
void OnUpdate(float deltaTime) override
{
    const Vec3 origin = m_Entity->GetWorldPosition();
    Debug::DrawRay(origin, m_Entity->GetForward() * 5.0f, RED);
    Debug::DrawWireSphere(origin, m_AttackRange, YELLOW);
}
```

| Function | Default color |
|---|---|
| `DrawLine(start, end, color, duration)` | green |
| `DrawRay(origin, direction, color, duration)`; the length of `direction` is the length of the line | red |
| `DrawWireBox(center, size, color, duration)`; `size` is the full size | yellow |
| `DrawWireSphere(center, radius, color, duration)` | sky blue |

`duration` is in seconds of unscaled time. With the default `0`, the shape is
shown until it has been drawn once, so calling the function every frame keeps
it visible. A positive duration keeps the shape without further calls. Up to
8192 shapes are kept at a time, and all of them are removed when play mode
stops.

## Quitting

`Application::Quit()` closes a standalone game after the current frame. In the
editor it stops play mode.

## Math

| Member | Description |
|---|---|
| `Math::Pi`, `Math::Deg2Rad`, `Math::Rad2Deg` | Constants |
| `Clamp(value, min, max)` | Limits a value to a range |
| `Lerp(a, b, t)` | Linear interpolation of floats or `Vec3`; `t` is not clamped |
| `Distance(a, b)`, `DistanceSquared(a, b)` | Distance between points |
| `Dot(a, b)`, `Cross(a, b)`, `Normalize(v)` | Vector operations |

`Vec3`, `Vec2`, `Color` and the color constants such as `RED` come from
QuarkCore and are available in every script.
