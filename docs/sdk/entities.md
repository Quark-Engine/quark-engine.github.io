# Entities

Every script receives the entity it is attached to in `m_Entity`, a
`CScriptEntity*`. Handles of other entities come from `Scene`, `Physics` and
the other helpers. Handles are owned by the engine: never delete them.

## Transform

`GetTransform()` returns an `SScriptTransform` whose `position`, `rotation`
and `scale` are references into the entity's transform. Assigning to them moves
the entity immediately.

```cpp
void OnUpdate(float deltaTime) override
{
    SScriptTransform transform = m_Entity->GetTransform();
    transform.position += transform.GetForward() * 3.0f * deltaTime;
    transform.rotation.y += 45.0f * deltaTime;
}
```

- Values are local, relative to the parent.
- Rotation is Euler angles in degrees, applied in Y, X, Z order.
- The forward axis is local -Z; `GetForward()`, `GetRight()` and `GetUp()`
  return unit vectors.
- `LookAt(target)` sets pitch and yaw toward a point and resets roll.
- `GetWorldPosition()` returns the position including all parents.

Do not keep an `SScriptTransform` after the entity is destroyed or another
scene is loaded; call `GetTransform()` again instead.

## Name, tags and state

| Function | Description |
|---|---|
| `GetId()` | Entity id, or `-1` for an empty handle |
| `GetName()`, `SetName(name)` | Entity name; names do not have to be unique |
| `HasTag(tag)`, `AddTag(tag)` | Case-sensitive tags |
| `SetActive(active)` | Enables or disables every component of the entity |
| `IsActive()` | Enabled state of the entity |

`SetActive(false)` hides the entity, removes it from physics and stops its
script callbacks. Children are not affected.

## Hierarchy

```cpp
CScriptEntity* pWeapon = Scene::FindEntityByName("Sword");
pWeapon->SetParent(m_Entity, false);

for (CScriptEntity* pChild : m_Entity->GetChildren())
{
    pChild->SetActive(false);
}
```

`SetParent(pParent, keepWorldTransform)` re-parents the entity; pass `nullptr`
to make it a root. With `keepWorldTransform = true` the entity stays in place
in the world.

## Other scripts

`GetScript<T>()` returns the script attached to an entity as class `T`, or
`nullptr`:

```cpp
void OnTriggerEnter(CScriptEntity* pOther) override
{
    if (Health* pHealth = pOther->GetScript<Health>())
    {
        pHealth->TakeDamage(10.0f);
    }
}
```

## Material and light shortcuts

`CScriptEntity` has shortcuts for the most common material and light settings:
`GetMaterialColor`/`SetMaterialColor`, emission color and intensity, metallic,
roughness, and light color, intensity, range and enabled state. The full set is
in [Rendering](rendering.md).

## Ids and destroyed entities

Entity ids are indices in the scene. When destroyed entities are removed at the
end of the frame, the entities that follow are renumbered, so a stored id may
then refer to a different entity. Handles (`CScriptEntity*`) follow their
entity and stay valid. Once their own entity is removed, a handle is still safe
to call but empty: `GetId()` returns -1 and the other methods do nothing.
Prefer keeping handles, names or tags instead of ids.

## Engine components

`GetTransformComponent()`, `GetMeshComponent()`, `GetRigidbodyComponent()` and
the other `Get*Component()` functions return engine types. They need the engine
headers and may change between versions; prefer the SDK helpers when they cover
what you need.
