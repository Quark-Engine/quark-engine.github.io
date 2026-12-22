# Particles

`ParticleSystem` controls the Particle System of an entity. Calls on entities
without one are ignored and getters return defaults. The component itself is
described in [Particles in the Editor](../editor/particles.md).

```cpp
ParticleSystem::Play(m_Explosion);
ParticleSystem::Emit(m_Sparks, 20);
ParticleSystem::SetRateOverTime(m_Smoke, 5.0f);
```

## Playback

| Function | Description |
|---|---|
| `Play(pEntity, withChildren = true)` | Starts or resumes the effect |
| `Pause(pEntity, withChildren = true)` | Freezes the particles |
| `Stop(pEntity, withChildren = true, clear = false)` | Stops emission; `clear` also removes living particles |
| `Clear(pEntity, withChildren = true)` | Removes living particles |
| `Emit(pEntity, count)` | Emits particles now |
| `IsPlaying`, `IsPaused`, `IsEmitting`, `IsAlive` | State of the effect |
| `GetParticleCount`, `GetTime` | Living particles and time in the current cycle |

`IsAlive` turns false when the last particle is gone. Use it to remove a
finished effect.

## Change over lifetime

| Function | Description |
|---|---|
| `SetColorOverLifetime(pEntity, vKeys)` | Gradient multiplied with the start color |
| `SetSizeOverLifetime(pEntity, vKeys, smooth = false)` | Curve multiplied with the start size |
| `SetSpeedOverLifetime(pEntity, vKeys, smooth = false)` | Curve multiplied with the speed |

A key is a time and a value. Time goes from 0 at birth to 1 at death. This
script makes a burst that shoots out, slows down and fades:

```cpp
void OnStart() override
{
    ParticleSystem::SetSpeedOverLifetime(m_Entity, { { 0.0f, 3.0f }, { 1.0f, 0.0f } }, true);
    ParticleSystem::SetSizeOverLifetime(m_Entity, { { 0.0f, 0.2f }, { 0.3f, 1.5f }, { 1.0f, 0.0f } }, true);
    ParticleSystem::SetColorOverLifetime(
        m_Entity, { { 0.0f, { 255, 220, 120, 255 } }, { 1.0f, { 255, 60, 20, 0 } } });
}
```

- A curve or gradient has up to 8 keys. More keys are dropped.
- Values can be above 1, negative values become 0.
- The change also applies to particles that are already alive.
- An empty list turns the curve or gradient off.
- `smooth` draws a smooth curve through the keys instead of straight lines.
