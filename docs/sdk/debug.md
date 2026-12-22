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
| `DrawArrow(origin, direction, color, duration)` | red |
| `DrawPoint(position, size, color, duration)` | yellow |
| `DrawWireBox(center, size, color, duration)`; `size` is the full size | yellow |
| `DrawRotatedWireBox(center, size, rotation, color, duration)`; `rotation` is in degrees | yellow |
| `DrawWireSphere(center, radius, color, duration)` | sky blue |
| `DrawWireCircle(center, radius, normal, color, duration)` | yellow |
| `DrawWireCapsule(start, end, radius, color, duration)` | sky blue |
| `DrawText(position, text, color, fontSize, duration)` | white |

`DrawText` writes at a point of the world. The text faces the camera, keeps its
size in pixels and is drawn over everything:

```cpp
Debug::DrawText(m_Entity->GetWorldPosition() + Vec3{ 0.0f, 2.0f, 0.0f }, "HP " + std::to_string(m_Health));
```

`duration` is in seconds of unscaled time. With the default `0`, the shape is
shown until it has been drawn once, so calling the function every frame keeps
it visible. A positive duration keeps the shape without further calls. Up to
32768 shapes and 1024 texts are kept at a time, and all of them are removed when
play mode stops.

## Profiler samples

The [Profiler](../editor/profiler.md) measures every script callback. Add samples
to measure its parts:

```cpp
void OnUpdate(float deltaTime) override
{
    Profiler::BeginSample("Find target");
    FindTarget();
    Profiler::EndSample();

    for (CScriptEntity* pEnemy : m_vEnemies)
    {
        const SProfilerSample sample("Update enemy");
        UpdateEnemy(pEnemy);
    }
}
```

`SProfilerSample` ends at the end of its block, also after `return`. Samples can
be nested. A sample that was not ended ends together with the callback.

Use fixed names, without numbers that change every frame. Samples do nothing in a
built game and on threads other than the main one.

## Errors in scripts

A script error does not close the editor:

- **Exception.** The console shows its text and the place it came from. The
  script keeps running.
- **Crash**, such as a null pointer or endless recursion. The console shows the
  reason and the stack, and the script is turned off until the next Play. The
  rest of the game continues.

A wrong call does nothing, and the console says why, once per Play: `AudioSource::Play: the
entity is null; the call was ignored`, or `'Door' has no Animator component; the
call was ignored`.

How to read the stack is described in
[Console in the Editor](../editor/console.md#errors-in-scripts).

## Quitting

`Application::Quit()` closes a standalone game after the current frame. In the
editor it stops play mode.

## Math

See [Math and Random](math.md).
