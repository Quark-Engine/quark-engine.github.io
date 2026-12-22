# Animation

`Animator` controls the Animator component of an entity. The usual way is to set
parameters and let the transitions of the
[controller](../editor/animator.md) choose the state:

```cpp
void OnUpdate(float deltaTime) override
{
    const Vec2 velocity = Rigidbody2D::GetVelocity(m_Entity);
    Animator::SetFloat(m_Entity, "Speed", std::fabs(velocity.x));
    Animator::SetBool(m_Entity, "Falling", velocity.y < -0.1f);
    if (Input::GetActionPressed("Jump"))
    {
        Animator::SetTrigger(m_Entity, "Jump");
    }
}
```

To animate a door or a menu without a clip, use [Tweens](tweens.md).

## Parameters

| Function | Description |
|---|---|
| `SetFloat`, `SetInt`, `SetBool` `(pEntity, name, value)` | Set a parameter |
| `SetTrigger(pEntity, name)`, `ResetTrigger(pEntity, name)` | Set a trigger; clear one that was not used yet |
| `GetFloat`, `GetInt`, `GetBool` `(pEntity, name)` | Read a parameter |

`SetInteger` and `GetInteger` are the same as `SetInt` and `GetInt`.

A trigger stays set until a transition uses it. A jump pressed a moment too
early therefore still happens; call `ResetTrigger` when you do not want that.

## States

| Function | Description |
|---|---|
| `Play(pEntity, state, layer, normalizedTime)` | Starts a state at once; `false` when there is no such state |
| `CrossFade(pEntity, state, normalizedDuration, layer)` | Blends to a state; the duration is a part of the current state |
| `CrossFadeInFixedTime(pEntity, state, seconds, layer)` | The same with a duration in seconds |
| `GetCurrentState(pEntity, layer)` | Name of the current state |
| `GetNextState(pEntity, layer)` | State a transition leads to, or empty text |
| `GetCurrentStateTag(pEntity, layer)` | Tag of the current state |
| `IsPlaying(pEntity, state, layer)` | Whether the state is the current one |
| `GetCurrentClip(pEntity)` | Name of the playing clip |
| `GetNormalizedTime(pEntity, layer)` | Played part of the state: `0.5` is halfway, `2` is two loops |
| `GetStateLength(pEntity, layer)` | Length of the state in seconds |
| `IsFinished(pEntity, layer)` | Whether a state without a loop has ended |
| `IsInTransition(pEntity, layer)`, `GetTransitionProgress(pEntity, layer)` | Transition that is running and its progress from `0` to `1` |

The last arguments can be left out: they mean the first layer.

```cpp
void Attack()
{
    if (!Animator::IsInTransition(m_Entity))
    {
        Animator::CrossFadeInFixedTime(m_Entity, "Attack", 0.1f);
    }
}
```

## Layers, speed, controller

| Function | Description |
|---|---|
| `GetLayerIndex(pEntity, name)` | Index of a layer, or `-1` |
| `SetLayerWeight(pEntity, layer, weight)`, `GetLayerWeight(pEntity, layer)` | Strength of a layer from `0` to `1` |
| `SetSpeed(pEntity, speed)`, `GetSpeed(pEntity)` | Playback speed; `1` is normal, `0` is a pause |
| `SetController(pEntity, path)` | Another controller file, for example for another weapon |

## Events

An event of a clip calls `OnAnimationEvent` of the script on the same entity:

```cpp
void OnAnimationEvent(const SAnimationEventInfo& event) override
{
    if (event.m_Function == "Footstep")
    {
        AudioSource::Play(m_Entity);
    }
    else if (event.m_Function == "Hit")
    {
        DealDamage(event.m_Int);
    }
}
```

`event` also has `m_Float`, `m_String`, the clip name `m_Clip`, the time
`m_Time` and the layer `m_Layer`.

## Order in a frame

Animators run after `OnUpdate()` and before `OnLateUpdate()`. A value that a
clip animates is written every frame, so a change of it in `OnUpdate()` is lost.
Change it in `OnLateUpdate()`, or animate a child instead.
