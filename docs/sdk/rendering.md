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

Directional and spot lights shine along the forward direction of the entity.
Rotate the entity to change it:

```cpp
void OnUpdate(float deltaTime) override
{
    SScriptTransform transform = m_Entity->GetTransform();
    transform.rotation.y += 10.0f * deltaTime;
}
```

`transform.LookAt(target)` aims the light at a point.

The position of a directional light does not matter. When a light is selected,
the Scene view shows rays for a directional light, a cone for a spot light and
the range of a point light.

![A directional and a spot light with the same rotation](../images/lights.png)

Versions up to 1.0.9 used a **Target** point instead. Older scenes and prefabs
are converted when they are opened, and the light keeps its direction.

## Camera

The main camera is the first enabled camera on the lowest **Target Display**. The
built game shows Display 1; other displays can be chosen in the
[Game view](../editor/game-view.md).

| Function | Description |
|---|---|
| `CameraAPI::GetMainCamera()` | Main camera entity, or `nullptr` |
| `CameraAPI::GetFov(pCamera)`, `SetFov(pCamera, fov)` | Vertical field of view in degrees, 1–179 |
| `CameraAPI::ScreenPointToRay(screenPos)` | World ray through a window pixel |
| `CameraAPI::GetPostProcess(pCamera)`, `SetPostProcess(pCamera, settings)` | [Post-processing](#post-processing) settings |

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

## Post-processing

Post-processing changes the finished image of a camera: colors, contrast,
vignette, tone mapping and chromatic aberration. Select the camera, turn on
**Post Processing** in the Camera component and set the effects. The result
shows in the Game view, in the camera preview and in the built game, on
OpenGL, Vulkan, Direct3D 11 and Direct3D 12. The Scene view is not changed.

| Setting | Field | Range | Default |
|---|---|---|---|
| Tone Mapping | `m_ToneMapping` | `PROJECT`, `NONE`, `ACES`, `NEUTRAL`, `REINHARD` | `PROJECT` |
| Chromatic Aberration | `m_ChromaticAberration` | 0–1 | `0` |
| Post Exposure | `m_PostExposure` | -10–10 stops | `0` |
| Contrast | `m_Contrast` | -100–100 | `0` |
| Color Filter | `m_ColorFilter` | Color | White |
| Hue Shift | `m_HueShift` | -180–180 degrees | `0` |
| Saturation | `m_Saturation` | -100–100 | `0` |
| Temperature | `m_Temperature` | -100 cold – 100 warm | `0` |
| Tint | `m_Tint` | -100 green – 100 magenta | `0` |
| Vignette Color | `m_VignetteColor` | Color | Black |
| Vignette Intensity | `m_VignetteIntensity` | 0–1 | `0` |
| Vignette Smoothness | `m_VignetteSmoothness` | 0.01–1 | `0.2` |

The default values change nothing, and a camera without effects costs no extra
pass.

![Without effects, and with a warm Temperature, higher Contrast and Vignette](../images/post-processing.png)

A script reads the settings, changes them and sets them back. This one turns
the image gray and darkens the corners when the player is hurt:

```cpp
void SetHurt(bool hurt)
{
    CScriptEntity* pCamera = CameraAPI::GetMainCamera();
    SCameraPostProcess settings = CameraAPI::GetPostProcess(pCamera);
    settings.m_Enabled = true;
    settings.m_Saturation = hurt ? -80.0f : 0.0f;
    settings.m_VignetteIntensity = hurt ? 0.5f : 0.0f;
    settings.m_VignetteColor = Color{ 90, 0, 0, 255 };
    CameraAPI::SetPostProcess(pCamera, settings);
}
```

Things to know:

- Screen space UI and ImGui are drawn after post-processing, so they keep their
  colors. World space canvases are part of the scene and are changed with it.
- Tone mapping works on lit meshes and the skybox. `PROJECT` uses the **ACES
  Tone Mapping** checkbox of the project settings.
- Post Exposure works on the image after tone mapping. It cannot bring back
  detail in areas that are already white; lower the exposure in the project
  settings for that.

## Fog

![Without fog and with fog](../images/fog.png)

Fog blends distant objects into one color. It belongs to the scene, so every
scene file has its own fog. Open **Layout > Lighting** and turn on **Fog** in
the Environment section.

| Setting | Field | Range | Default |
|---|---|---|---|
| Fog | `m_Enabled` | On or off | Off |
| Color | `m_Color` | Color | Gray |
| Mode | `m_Mode` | `LINEAR`, `EXPONENTIAL`, `EXPONENTIAL_SQUARED` | `EXPONENTIAL_SQUARED` |
| Density | `m_Density` | 0–1, exponential modes only | `0.01` |
| Start, End | `m_Start`, `m_End` | Distance in world units, linear mode only | `0`, `300` |

- **Linear** starts at Start and hides everything at End.
- **Exponential** gets thicker right in front of the camera.
- **Exponential Squared** keeps near objects clear and gets thick further away.

`RenderSettings` changes the fog of the active scene. This script makes the fog
thicker while the player is in a cave:

```cpp
void OnUpdate(float deltaTime) override
{
    SFog fog = RenderSettings::GetFog();
    fog.m_Enabled = true;
    fog.m_Mode = EFogMode::EXPONENTIAL_SQUARED;
    fog.m_Color = Color{ 40, 45, 55, 255 };
    fog.m_Density = Math::Lerp(fog.m_Density, m_InCave ? 0.08f : 0.005f, 2.0f * deltaTime);
    RenderSettings::SetFog(fog);
}
```

Things to know:

- Fog covers meshes, 3D text, sprites, tilemaps and particles. It does not
  cover the skybox, a solid color background or UI. Pick a fog color close to
  the horizon, or use a solid color background of the same color.
- The distance is measured along the view direction of the camera, so turning
  the camera moves the fog edge a little.
- Additive particles fade out in fog instead of taking its color.
- Fog is applied after tone mapping, so the fog color on screen is the color you
  picked. [Post-processing](#post-processing) then changes it with the rest of
  the image.
- `SceneManager::LoadScene` replaces the fog with the one of the new scene.
  Scenes added with `ESceneLoadMode::ADDITIVE` keep the current fog.
- Changes made by scripts in play mode are reverted when it stops.
- **Fog** in the effects menu of the Scene view toolbar hides the fog only in the
  Scene view. In 2D mode the Scene view never shows it.
