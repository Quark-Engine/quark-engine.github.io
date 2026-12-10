# Physics

Entities take part in physics through their Collision and Rigidbody
components. Scripts query the physics world and drive rigidbodies through
`Physics`.

## Raycasts

```cpp
SRaycastHit hit;
const Vec3 origin = m_Entity->GetWorldPosition();
if (Physics::Raycast(origin, { 0.0f, -1.0f, 0.0f }, 1.1f, hit, false, m_Entity->GetId()))
{
    Debug::Log("Standing on " + hit.m_pEntity->GetName());
}
```

All queries share the last two parameters:

- `includeTriggers` — also hit trigger colliders; `false` by default.
- `ignoreEntityId` — skip one entity, usually the caller, so the query does not
  hit its own collider; `-1` by default.

The direction does not need to be normalized. `SRaycastHit` holds `m_Hit`,
`m_pEntity`, `m_EntityId`, `m_Point`, `m_Normal` and `m_Distance`; read the
other fields only when `m_Hit` is true.

| Function | Description |
|---|---|
| `Raycast(origin, dir, maxDistance, outHit, ...)` | Nearest hit along a ray |
| `Raycast(origin, dir, maxDistance, ...)` | Whether a ray hits anything |
| `RaycastAll(origin, dir, maxDistance, ...)` | Every hit, nearest first, at most 64 |
| `RaycastWithTag(origin, dir, tag, ...)` | Nearest hit on an entity with a tag |
| `RaycastIgnoreTag(origin, dir, tag, ...)` | Nearest hit, passing through entities with a tag |
| `SphereCast(origin, radius, dir, maxDistance, outHit, ...)` | Swept sphere, for thick rays |
| `BoxCast(origin, halfExtents, dir, maxDistance, outHit, ...)` | Swept axis-aligned box |

## Overlaps

```cpp
for (CScriptEntity* pEntity : Physics::OverlapSphere(m_Entity->GetWorldPosition(), 5.0f))
{
    Physics::AddImpulse(pEntity, { 0.0f, 10.0f, 0.0f });
}
```

`OverlapSphere(center, radius, ...)`, `OverlapSphereWithTag(center, radius,
tag, ...)` and `OverlapBox(center, halfExtents, ...)` return the entities whose
colliders overlap the shape.

## Rigidbodies

| Function | Description |
|---|---|
| `AddForce(pEntity, force)` | Continuous force, applied in the next physics step |
| `AddImpulse(pEntity, impulse)` | Instant change of velocity, for jumps and hits |
| `AddTorque(pEntity, torque)` | Rotational force |
| `SetVelocity`, `GetVelocity` | Linear velocity in units per second |
| `SetAngularVelocity`, `GetAngularVelocity` | Angular velocity |
| `IsGrounded(pEntity)` | Whether the body rested on a surface in the last step |
| `SetTrigger`, `IsTrigger` | Turns a collider into a trigger |
| `SetGravity`, `GetGravity` | World gravity, `(0, -9.81, 0)` by default |

Calls on entities without a rigidbody are ignored. Apply continuous forces in
`OnFixedUpdate` so the result does not depend on the frame rate.

```cpp
void OnFixedUpdate(float fixedDeltaTime) override
{
    const float move = Input::GetAxis("Horizontal");
    Physics::AddForce(m_Entity, { move * 20.0f, 0.0f, 0.0f });

    if (Input::GetActionPressed("Jump") && Physics::IsGrounded(m_Entity))
    {
        Physics::AddImpulse(m_Entity, { 0.0f, 5.0f, 0.0f });
    }
}
```

## Collisions and triggers

Override these `IScript` callbacks to react to contacts. Both entities of a
contact receive them.

| Callback | When |
|---|---|
| `OnCollisionEnter(const SCollisionInfo&)` | A contact begins |
| `OnCollisionStay(const SCollisionInfo&)` | Every physics step while the contact lasts |
| `OnCollisionExit(CScriptEntity* pOther)` | The contact ends |
| `OnTriggerEnter(CScriptEntity* pOther)` | A collider enters a trigger |
| `OnTriggerStay(CScriptEntity* pOther)` | Every physics step while it stays inside |
| `OnTriggerExit(CScriptEntity* pOther)` | It leaves the trigger |

`SCollisionInfo` holds the other entity (`m_pOther`), the contact point, the
normal pointing toward the receiving entity and the penetration depth.

When one of the entities is destroyed, the contact simply ends: neither
`OnCollisionExit` nor `OnTriggerExit` is called, and no physics callback
reports the entity after `Scene::Destroy`.

```cpp
void OnTriggerEnter(CScriptEntity* pOther) override
{
    if (pOther->HasTag("Player"))
    {
        EventBus::Emit("CoinCollected");
        m_Entity->SetActive(false);
    }
}
```

`Scene::Destroy` is safe in physics callbacks too: the entity is disabled at
once and removed at the end of the frame.
