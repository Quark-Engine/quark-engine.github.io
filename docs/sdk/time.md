# Time and Timers

## Time

| Function | Description |
|---|---|
| `Time::GetDeltaTime()` | Frame time in seconds multiplied by the time scale |
| `Time::GetUnscaledDeltaTime()` | Frame time ignoring the time scale, at most 0.1 s |
| `Time::GetFixedDeltaTime()` | Fixed physics step, 0.02 s by default |
| `Time::SetFixedDeltaTime(step)` | Sets the fixed step, clamped to 0.001–1 s |
| `Time::GetTime()` | Scaled seconds since play mode started |
| `Time::GetTimeScale()`, `SetTimeScale(scale)` | Speed of game time; 1 is normal |

Scaled time drives `OnUpdate`, `OnFixedUpdate`, physics and timers. Setting the
time scale to `0` pauses physics, fixed updates and timers, and makes
`OnUpdate` receive `0`, while `OnUpdate` and `OnLateUpdate` keep running so
menus still work. Use unscaled time for animations of a pause menu.

```cpp
void TogglePause()
{
    Time::SetTimeScale(Time::GetTimeScale() > 0.0f ? 0.0f : 1.0f);
}
```

## Timers

`IScript` can run code later without a counter in `OnUpdate`:

```cpp
void OnStart() override
{
    Invoke(3.0f, [this]()
    {
        m_Entity->SetActive(false);
    });

    m_SpawnTimer = InvokeRepeating(1.0f, 0.5f, [this]()
    {
        Scene::Instantiate(m_EnemyPrefab);
    });
}
```

| Function | Description |
|---|---|
| `Invoke(delay, callback)` | Runs once after `delay` seconds |
| `InvokeRepeating(delay, rate, callback)` | Runs after `delay`, then every `rate` seconds |
| `CancelInvoke(timerId)` | Cancels one timer |
| `CancelAllInvokes()` | Cancels every timer of this script |

Both functions return a timer id, or `0` when nothing was scheduled. Timers
count scaled time, run after `OnUpdate`, and are cancelled automatically when
the script is destroyed, so capturing `this` is safe.
