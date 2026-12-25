# Tweens

A tween changes a value smoothly over time: it moves a platform, fades a menu,
makes a coin pop. You describe the animation once and the engine plays it; no
timers or counters in `OnUpdate()`.

```cpp
Tween(m_Entity).Move({ 0.0f, 3.0f, 0.0f }, 0.5f).Ease(EEase::OUT_BACK);
```

The tween starts at the end of the statement.

## Steps

| Function | Description |
|---|---|
| `Move(position, seconds)` | Moves to a local position |
| `MoveBy(offset, seconds)` | Moves by an offset from where the entity is when the step starts |
| `MoveAnchored(position, seconds)` | Moves a UI element to an anchored position |
| `Rotate(degrees, seconds)` | Turns to a rotation the shortest way |
| `RotateBy(degrees, seconds)` | Turns by an angle; `360` is a full turn |
| `Scale(scale, seconds)` | Scales to a `Vec3` or to one number |
| `Fade(alpha, seconds)` | Fades to an opacity from `0` to `1`: UI elements, sprites and materials |
| `Tint(color, seconds)` | Changes the color of a UI element, sprite, 2D light or material |
| `Value(from, to, seconds, callback)` | Calls `callback(value)` every frame; animates anything |
| `Wait(seconds)` | Pause |
| `Call(callback)` | Calls a function |

Steps play one after another. `With()` makes the next step start together with
the previous one:

```cpp
Tween(m_Entity)
    .Move({ 0.0f, 2.0f, 0.0f }, 0.3f)
    .With()
    .Fade(1.0f, 0.3f)
    .Wait(1.0f)
    .Fade(0.0f, 0.5f)
    .OnComplete([this]() { Scene::Destroy(m_Entity); });
```

## Settings of a step

These functions change the step written before them.

| Function | Description |
|---|---|
| `Ease(ease)` | Shape of the motion, `EEase::OUT_QUAD` by default |
| `Delay(seconds)` | Waits before the step starts |

`EEase` has `LINEAR` and the `IN_`, `OUT_` and `IN_OUT_` forms of `SINE`,
`QUAD`, `CUBIC`, `QUART`, `QUINT`, `EXPO`, `CIRC`, `BACK`, `ELASTIC` and
`BOUNCE`. `IN` starts slowly, `OUT` ends slowly. `OUT_BACK` goes a little past
the target and returns, which suits buttons and pop-ups.

## Settings of the tween

| Function | Description |
|---|---|
| `Loops(count)` | Plays all steps `count` times; `-1` repeats forever |
| `Loops(count, ETweenLoop::YOYO)` | Every second pass plays backward |
| `Unscaled()` | Ignores the time scale; use it in a pause menu |
| `OnComplete(callback)` | Called after the last pass |

```cpp
Tween(m_Entity).MoveBy({ 0.0f, 0.5f, 0.0f }, 1.0f).Ease(EEase::IN_OUT_SINE).Loops(-1, ETweenLoop::YOYO);
```

`Call` steps do not run in a backward pass.

## Controlling a tween

`Start()` returns a handle:

```cpp
m_Move = Tween(m_Entity).Move(m_Target, 2.0f).Start();

if (m_Blocked)
{
    m_Move.Pause();
}
```

| Function | Description |
|---|---|
| `IsActive()` | Whether the tween is still playing or paused |
| `Pause()`, `Resume()` | Stops and continues it |
| `Complete()` | Jumps to the end and calls `OnComplete` |
| `Kill()` | Stops where it is, without `OnComplete` |
| `KillTweens(pEntity)` | Stops all tweens of an entity |

In a [coroutine](scripting.md), wait for a tween with `co_await`:

```cpp
CCoroutine OpenDoor()
{
    co_await WaitForTween(Tween(m_Entity).RotateBy({ 0.0f, 90.0f, 0.0f }, 1.0f).Start());
    Debug::Log("The door is open");
}
```

## Good to know

- A tween stops when its entity or the script that started it is destroyed, so
  capturing `this` in callbacks is safe.
- Tweens play after `OnUpdate()` and before `OnLateUpdate()`.
- Two tweens of the same property of one entity fight each other; the one
  started later wins. Call `KillTweens` before starting a new one.
- For an animation without an entity, write `Tween().Value(...)`.
