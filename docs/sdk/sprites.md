# Sprites

`SpriteRenderer` changes the Sprite Renderer of an entity. Calls on entities
without one are ignored and getters return defaults.

```cpp
SpriteRenderer::SetSprite(m_Entity, "player.png", 2);
SpriteRenderer::SetFlippedX(m_Entity, velocity.x < 0.0f);
SpriteRenderer::SetColor(m_Entity, { 255, 255, 255, 128 });
```

## Sprites and sheets

`SetSprite(pEntity, sprite, index = 0)` takes an image path relative to
`Application::GetDataPath()`, or one of the built-in sprites `"Square"`,
`"Circle"` and `"Triangle"`. An empty path hides the sprite.

Images sliced in the Assets panel hold several sprites, counted from the top
left. Step through them for a frame animation:

```cpp
void OnUpdate(float deltaTime) override
{
    m_Time += deltaTime;
    const int count = SpriteRenderer::GetSpriteCount(m_Entity);
    SpriteRenderer::SetSpriteIndex(m_Entity, static_cast<int>(m_Time * 8.0f) % count);
}
```

| Function | Description | Default |
|---|---|---|
| `SetSprite`, `GetSprite` | Image path or built-in sprite | empty |
| `SetSpriteIndex`, `GetSpriteIndex` | Sprite in a sliced image | `0` |
| `GetSpriteCount` | Number of sprites in the image | `0` |
| `SetColor`, `GetColor` | Tint; alpha makes the sprite transparent | `WHITE` |
| `SetFlippedX`, `IsFlippedX` | Mirrors the sprite horizontally; colliders are not affected | `false` |
| `SetFlippedY`, `IsFlippedY` | Mirrors the sprite vertically | `false` |
| `SetOrderInLayer`, `GetOrderInLayer` | Order inside the sorting layer; higher is on top | `0` |
| `SetSortingLayer`, `GetSortingLayer` | Sorting layer by name | empty |
| `SetReceivingLight`, `IsReceivingLight` | Whether [2D lights](lighting-2d.md) change the sprite | `false` |

The defaults are what getters return when the entity has no Sprite Renderer.

## Draw order

Sprites, Tilemaps and particle systems are drawn in one sorted list:

1. By sorting layer, in the order of the project settings.
2. By Order in Layer inside the layer, lower first.
3. By distance from the camera, farther first.

Unknown layer names passed to `SetSortingLayer` leave the layer unchanged.
