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

## Bones

`GetBoneTransform` returns the place of a bone of a
[character with a skeleton](../editor/animator.md#characters-with-a-skeleton),
for example to put a weapon into a hand:

```cpp
void OnLateUpdate(float deltaTime) override
{
    Vec3 position;
    Vec3 rotation;
    if (Animator::GetBoneTransform(m_pCharacter, "Hand_R", position, rotation))
    {
        SScriptTransform transform = m_Entity->GetTransform();
        transform.position = position;
        transform.rotation = rotation;
    }
}
```

The position and the rotation are in world space, so the weapon must not be a
child of another entity. The function returns `false` when the model has no such
bone. Call it in `OnLateUpdate()`: the bones have already moved in this frame.

In a [humanoid](../editor/animator.md#humanoid-characters) a bone can be found by
its role, so the same script works with different models:

```cpp
Animator::GetBoneTransform(m_pCharacter, EHumanBodyBone::RIGHT_HAND, position, rotation);
```

`IsHuman(pEntity)` tells whether the model is a humanoid, and
`GetHumanBoneName(pEntity, bone)` returns the name of the bone in the model.

## Root motion

With **Apply Root Motion** the movement of the
[animation](../editor/animator.md#root-motion) moves the entity.
`SetApplyRootMotion(pEntity, enabled)` turns it on and off.

To use the movement yourself, override `OnAnimatorMove` and return `true`. The
engine then does not move the entity:

```cpp
bool OnAnimatorMove(const Vec3& deltaPosition, const Quaternion& deltaRotation) override
{
    m_Entity->GetTransform().position += deltaPosition * m_StepScale;
    return true;
}
```

The movement of the frame is in world space. It is called only while Apply Root
Motion is on. `GetDeltaPosition(pEntity)` and `GetDeltaRotation(pEntity)` return
the same values later in the frame.

## IK

Inverse kinematics bends an arm or a leg so that the hand or the foot reaches a
point. It needs a [humanoid](../editor/animator.md#humanoid-characters) and **IK
Pass** turned on in the settings of a layer of the controller. Set the goals in
`OnAnimatorIK`:

```cpp
void OnAnimatorIK(int layer) override
{
    Animator::SetIKPosition(m_Entity, EAvatarIkGoal::RIGHT_HAND, m_HandlePosition);
    Animator::SetIKPositionWeight(m_Entity, EAvatarIkGoal::RIGHT_HAND, 1.0f);
}
```

| Function | Description |
|---|---|
| `SetIKPosition(pEntity, goal, position)`, `SetIKPositionWeight(pEntity, goal, weight)` | Point for the wrist or the ankle |
| `SetIKRotation(pEntity, goal, rotation)`, `SetIKRotationWeight(pEntity, goal, weight)` | Rotation of the hand or the foot |
| `SetIKHint(pEntity, goal, position, weight)` | Point the elbow or the knee bends towards |
| `GetIKPosition(pEntity, goal)`, `GetIKRotation(pEntity, goal)` | Without a goal, the place in the animation |
| `SetBodyPosition(pEntity, position)`, `GetBodyPosition(pEntity)` | Moves the whole body |

Positions and rotations are in world space. A weight of `0` keeps the animation
and `1` reaches the goal; change it gradually to avoid a jerk. The goals are
cleared before every call, so set them every time.

### Feet on the ground

`PlaceFeet` puts both feet on steps and slopes: it looks for the ground under
each foot, lowers the body so that the lower foot reaches it, and tilts the feet:

```cpp
void OnAnimatorIK(int layer) override
{
    Animator::PlaceFeet(m_Entity);
}
```

The ground needs a 3D collider. The collider of the character itself is ignored.
`SFootPlacement` as the second argument sets the largest step, the weight and the
layers of the ground.

### Look at a target

```cpp
void OnAnimatorIK(int layer) override
{
    Animator::SetLookAtPosition(m_Entity, m_TargetPosition);
    Animator::SetLookAtWeight(m_Entity, 1.0f, 0.2f, 1.0f);
}
```

The weights are for everything, the body, the head and the eyes. The last one,
`clampWeight`, limits the turn: `0` allows any angle, `1` forbids turning.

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
