# Rendering

## Materials

`MaterialAPI` changes the material of one entity. Calls on entities without a
material are ignored and getters return defaults.

```cpp
MaterialAPI::SetColor(m_Entity, RED);
MaterialAPI::SetEmissionColor(m_Entity, ORANGE);
MaterialAPI::SetEmissionIntensity(m_Entity, 2.0f);
```

| Function | Description | Default |
|---|---|---|
| `SetColor`, `GetColor` | Albedo color, tints the texture | `WHITE` |
| `SetEmissionColor`, `GetEmissionColor` | Color of emitted light | black |
| `SetEmissionIntensity`, `GetEmissionIntensity` | Emission strength; `0` disables it | `0` |
| `SetMetallic`, `GetMetallic` | `0` non-metal to `1` metal | `0` |
| `SetRoughness`, `GetRoughness` | `0` mirror-like to `1` fully rough | `0.5` |
| `SetTexture`, `GetTexture` | Albedo texture path; an empty path removes it | empty |
| `SetUVScale`, `GetUVScale` | Texture tiling | `(1, 1)` |

## Lights

`LightAPI` changes the light component of an entity:

```cpp
LightAPI::SetType(m_Entity, EScriptLightType::SPOT);
LightAPI::SetSpotAngle(m_Entity, 30.0f);
LightAPI::SetIntensity(m_Entity, 3.0f);
```

| Function | Description | Default |
|---|---|---|
| `SetEnabled`, `IsEnabled` | Turns the light on or off | `false` |
| `SetColor`, `GetColor` | Light color | `WHITE` |
| `SetIntensity`, `GetIntensity` | Brightness | `1` |
| `SetRange`, `GetRange` | Distance at which point and spot lights fade out | `10` |
| `SetSpotAngle`, `GetSpotAngle` | Spot cone angle in degrees | `45` |
| `SetType`, `GetType` | `DIRECTIONAL`, `POINT`, `SPOT` or `AREA` | `POINT` |

The defaults are what getters return when the entity has no light.

## Camera

The main camera is the first entity in the scene with an enabled camera
component.

| Function | Description |
|---|---|
| `CameraAPI::GetMainCamera()` | Main camera entity, or `nullptr` |
| `CameraAPI::GetFov(pCamera)`, `SetFov(pCamera, fov)` | Vertical field of view in degrees, 1–179 |
| `CameraAPI::ScreenPointToRay(screenPos)` | World ray through a window pixel |

`ScreenPointToRay` combined with a raycast finds what is under the cursor:

```cpp
if (Input::IsMouseButtonPressed(Mouse::Left))
{
    const SRay ray = CameraAPI::ScreenPointToRay(Input::GetMousePosition());
    SRaycastHit hit;
    if (Physics::Raycast(ray.m_Origin, ray.m_Direction, 100.0f, hit))
    {
        Debug::Log("Clicked " + hit.m_pEntity->GetName());
    }
}
```

A follow camera is best moved in `OnLateUpdate`, after every other script has
moved its entity:

```cpp
void OnLateUpdate(float deltaTime) override
{
    if (!m_pTarget)
    {
        return;
    }
    const Vec3 desired = m_pTarget->GetWorldPosition() + Vec3{ 0.0f, 3.0f, 6.0f };
    SScriptTransform transform = m_Entity->GetTransform();
    transform.position = Math::Lerp(transform.position, desired, 5.0f * deltaTime);
    transform.LookAt(m_pTarget->GetWorldPosition());
}
```
