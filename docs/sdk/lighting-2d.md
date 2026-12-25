# 2D Lighting

`Light2D` changes the Light 2D of an entity, `ShadowCaster2D` its Shadow
Caster 2D. Calls on entities without the component are ignored. The components
are described in [2D Lighting in the editor](../editor/lighting-2d.md).

```cpp
Light2D::SetColor(m_Entity, { 255, 180, 90, 255 });
Light2D::SetIntensity(m_Entity, 1.5f);
Light2D::SetOuterRadius(m_Entity, 6.0f);
```

## Light2D

| Function | Description | Default |
|---|---|---|
| `SetEnabled`, `IsEnabled` | Turns the light on or off | `false` |
| `SetKind`, `GetKind` | `ELight2DKind::GLOBAL`, `POINT`, `SPOT` or `DIRECTIONAL` | `GLOBAL` |
| `SetColor`, `GetColor` | Color of the light | `WHITE` |
| `SetIntensity`, `GetIntensity` | Brightness, 1 for normal | `0` |
| `SetInnerRadius`, `GetInnerRadius` | Distance with full light | `0` |
| `SetOuterRadius`, `GetOuterRadius` | Distance where the light ends | `0` |
| `SetInnerAngle`, `GetInnerAngle` | Angle of a spot light with full light, in degrees | `0` |
| `SetOuterAngle`, `GetOuterAngle` | Angle of a spot light where the light ends | `0` |
| `SetFalloff`, `GetFalloff` | How fast the light fades out, 0–1 | `0` |
| `SetCastingShadows`, `IsCastingShadows` | Draws shadows of Shadow Casters 2D | `false` |
| `SetShadowStrength`, `GetShadowStrength` | Darkness of the shadows, 0–1 | `0` |
| `SetShadowSoftness`, `GetShadowSoftness` | Blur of the shadow edges, 0–1 | `0` |
| `SetShadowLength`, `GetShadowLength` | Length of the shadows of a directional light, in units | `0` |
| `SetLayerAffected`, `IsLayerAffected` | Lights a sorting layer or leaves it out | `false` |
| `AffectAllLayers` | Lights every sorting layer | |

The defaults are what getters return when the entity has no Light 2D. Values
outside their range are clamped, and the inner radius and angle never exceed the
outer ones.

Spot and directional lights shine along the up axis of the entity. Rotate the
entity to aim them.

## ShadowCaster2D

| Function | Description | Default |
|---|---|---|
| `SetEnabled`, `IsEnabled` | Whether the entity casts a shadow | `false` |
| `SetSelfShadows`, `HasSelfShadows` | Whether the shadow covers the entity itself | `false` |

## Sprites and Tilemaps without light

`SpriteRenderer::SetReceivingLight(pEntity, false)` and
`Tilemap::SetReceivingLight(pEntity, false)` draw the entity with full
brightness. `IsReceivingLight` returns the current state.

## Flickering torch

```cpp
void OnUpdate(float deltaTime) override
{
    m_Time += deltaTime;
    const float flicker = std::sin(m_Time * 11.0f) * 0.08f + std::sin(m_Time * 23.0f) * 0.05f;
    Light2D::SetIntensity(m_Entity, 1.2f + flicker);
    Light2D::SetOuterRadius(m_Entity, 5.0f + flicker);
}
```

## Time of day

Put this on a directional light to move the sun over the scene:

```cpp
void OnUpdate(float deltaTime) override
{
    m_Hour = std::fmod(m_Hour + deltaTime * 0.1f, 12.0f);
    const float height = std::sin(m_Hour / 12.0f * 3.14159f);
    m_Entity->GetTransform().rotation.z = 90.0f + m_Hour * 15.0f;
    Light2D::SetIntensity(m_Entity, height);
    Light2D::SetShadowLength(m_Entity, 1.0f + 6.0f * (1.0f - height));
}
```
