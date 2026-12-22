# Math and Random

## Numbers

| Function | Description |
|---|---|
| `Math::Pi`, `Deg2Rad`, `Rad2Deg`, `Infinity` | Constants |
| `Clamp(value, min, max)`, `Clamp01(value)` | Limits a value |
| `Sign(value)`, `Approximately(a, b)` | Sign; comparison of floats |
| `Repeat(value, length)`, `PingPong(value, length)` | Wraps a value; moves it back and forth |
| `InverseLerp(a, b, value)`, `Remap(value, fromMin, fromMax, toMin, toMax)` | Position in a range; moves a value to another range |
| `SmoothStep(a, b, t)`, `Ease(ease, t)` | Interpolation with a soft start and end; [easing curves](tweens.md) |
| `DeltaAngle(a, b)` | Shortest difference of two angles in degrees |

## Moving toward a target

| Function | Works with | Use |
|---|---|---|
| `Lerp(a, b, t)` | `float`, `Vec2`, `Vec3`, `Color` | A point between two values |
| `MoveTowards(current, target, maxDelta)` | `float`, `Vec2`, `Vec3` | Constant speed, stops at the target |
| `SmoothDamp(current, target, velocity, smoothTime, deltaTime)` | `float`, `Vec2`, `Vec3` | Soft follow without overshoot; the best choice for cameras |

`LerpAngle`, `MoveTowardsAngle` and `SmoothDampAngle` do the same with degrees
and take the short way across `360`.

```cpp
Vec3 m_Velocity;

void OnLateUpdate(float deltaTime) override
{
    SScriptTransform transform = m_Entity->GetTransform();
    const Vec3 target = m_pPlayer->GetWorldPosition() + Vec3{ 0.0f, 5.0f, 8.0f };
    transform.position = Math::SmoothDamp(transform.position, target, m_Velocity, 0.2f, deltaTime);
}
```

## Vectors

`Distance`, `DistanceSquared`, `Dot`, `Cross`, `Normalize`, `Angle(a, b)`,
`ProjectOnPlane(v, normal)` and `Reflect(direction, normal)`.

## Rotations

A transform stores its rotation as angles in degrees. Quaternions help to
combine and blend rotations:

| Function | Description |
|---|---|
| `Euler(degrees)`, `ToEuler(rotation)` | Converts from and to the angles of a transform |
| `AngleAxis(degrees, axis)` | Rotation around an axis |
| `LookRotation(direction, up)` | Rotation that looks along a direction |
| `Rotate(rotation, v)`, `Inverse(rotation)` | Turns a vector; opposite rotation |
| `Slerp(a, b, t)`, `RotateTowards(a, b, maxDegrees)` | Blends; turns with a constant speed |
| `Angle(a, b)` | Degrees between two rotations |

`a * b` applies `b` first and then `a`.

```cpp
const Quaternion current = Math::Euler(transform.rotation);
const Quaternion target = Math::LookRotation(m_pPlayer->GetWorldPosition() - m_Entity->GetWorldPosition());
transform.rotation = Math::ToEuler(Math::RotateTowards(current, target, 180.0f * deltaTime));
```

## Noise

`PerlinNoise(x)`, `PerlinNoise(x, y)` and `PerlinNoise(x, y, z)` return smooth
values from `0` to `1`. The same coordinates always give the same value. Use
them for terrain, wind and camera shake.

```cpp
const float height = Math::PerlinNoise(x * 0.05f, z * 0.05f) * 10.0f;
```

## Random

| Function | Description |
|---|---|
| `Random::Value()` | From `0` to `1` |
| `Random::Range(min, max)` | A `float` from `min` to `max`, or an `int` from `min` to `max - 1` |
| `Random::Chance(probability)` | `true` with the probability; `0.25` is one time in four |
| `Random::InsideUnitCircle()`, `OnUnitSphere()`, `InsideUnitSphere()` | Random points |
| `Random::Pick(items)`, `Shuffle(items)` | A random item; random order |
| `Random::InitState(seed)` | Makes the numbers repeat |

### Several generators with a seed

`Random` is shared by all scripts. When a level must be the same for the same
seed, give its generator its own stream, so nothing else changes its numbers:

```cpp
CRandomStream stream(m_LevelSeed);
for (int i = 0; i < 20; ++i)
{
    const Vec3 position = { stream.Range(-50.0f, 50.0f), 0.0f, stream.Range(-50.0f, 50.0f) };
    Scene::Instantiate(m_TreePrefab, position);
}
```

`CRandomStream` has the same functions as `Random` and gives the same numbers
on every platform.
