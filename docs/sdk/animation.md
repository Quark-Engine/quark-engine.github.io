# Animation

`Animator` drives the Animator component of an entity: it plays clips of
sprite frames and moves between them by the transitions set up in the
inspector. Scripts set parameters; the transitions read them. Every function
takes the entity first; calls on entities without an Animator are ignored and
getters return defaults.

```cpp
const Vec2 velocity = Rigidbody2D::GetVelocity(m_Entity);
Animator::SetFloat(m_Entity, "Speed", std::abs(velocity.x));
Animator::SetBool(m_Entity, "Falling", velocity.y < -0.1f);
if (Input::GetActionPressed("Jump"))
{
    Animator::SetTrigger(m_Entity, "Jump");
}
```

The Animator draws through the Sprite Renderer of the same entity. Every frame,
after `OnUpdate` of all scripts and before `OnLateUpdate`, it advances the
playing clip by the scaled delta time, takes at most one transition, and writes
the frame into the Sprite Renderer's sprite and sprite index. A script that
sets the sprite itself in `OnUpdate` is overwritten; set it in `OnLateUpdate`
or disable the Animator.

## Parameters

| Function | Description |
|---|---|
| `SetFloat(pEntity, name, value)` | Sets a Float parameter |
| `SetInteger(pEntity, name, value)` | Sets an Int parameter |
| `SetBool(pEntity, name, value)` | Sets a Bool parameter |
| `SetTrigger(pEntity, name)` | Sets a Trigger parameter |
| `ResetTrigger(pEntity, name)` | Clears a Trigger that no transition used yet |
| `GetFloat(pEntity, name)` | Value of a parameter, `0` when unknown |
| `GetInteger(pEntity, name)` | Value of a parameter, rounded |
| `GetBool(pEntity, name)` | Whether a Bool or Trigger parameter is set |

Parameters start at the defaults set in the inspector each time Play starts.
Int values are rounded, Bool and Trigger values become `0` or `1`. A Trigger
stays set until a transition that checks it is taken, which clears it, so a
trigger set during a clip that cannot leave yet fires as soon as it can.
Unknown names are ignored.

## Playing clips

| Function | Description |
|---|---|
| `Play(pEntity, clip)` | Starts a clip from its first frame; `false` when there is no such clip |
| `GetCurrentClip(pEntity)` | Name of the playing clip, empty before the first frame |
| `IsPlaying(pEntity, clip)` | Whether that clip is playing |
| `GetNormalizedTime(pEntity)` | Time in the clip divided by its length: `0.5` is halfway, `2` is two loops |
| `IsFinished(pEntity)` | Whether a clip without Loop has shown its last frame for its full time |
| `SetSpeed(pEntity, speed)` | Playback speed, `0` (paused) to `100`; `1` is normal |
| `GetSpeed(pEntity)` | Playback speed |

`Play` skips the transitions and starts the clip at once. Transitions out of
that clip are checked at the next Animator update, which comes later in the
same frame when `Play` is called from `OnUpdate`. A clip without Loop stops on its last
frame. Speed multiplies the scaled delta time, so `Time::SetTimeScale` also
slows the Animator.

```cpp
void OnUpdate(float deltaTime) override
{
    if (Animator::IsPlaying(m_Entity, "Attack") && Animator::IsFinished(m_Entity))
    {
        Animator::Play(m_Entity, "Idle");
    }
}
```

## How transitions are chosen

Each frame the Animator checks the transitions from **Any State** first, then
those from the playing clip, in the order of the list, and takes the first one
that passes. A transition passes when all its conditions are true and, if it
waits for the exit time, when the normalized time of the clip has reached the
exit time. A transition without conditions always waits for its exit time. An
Any State transition never restarts the clip it leads to.

| Condition | Parameter types | True when |
|---|---|---|
| If | Bool, Trigger | The value is set |
| If Not | Bool, Trigger | The value is not set |
| Greater | Float, Int | The value is above the threshold |
| Less | Float, Int | The value is below the threshold |
| Equals | Int | The value equals the threshold |
| Not Equal | Int | The value differs from the threshold |

The new clip starts from its first frame. See [the Animator in the
editor](../editor/animator.md) to set up clips and transitions.
