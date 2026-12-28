# Search in the Hierarchy

The field at the top of the Hierarchy leaves only the entities you are looking
for. Parents of the found entities stay in the list in gray.

| Search | Finds |
|---|---|
| `lamp` | Entities with `lamp` in the name or in a tag |
| `tag:enemy` | Entities with `enemy` in a tag |
| `t:Light` | Entities with a Light component |
| `t:EnemyChase` | Entities with the EnemyChase script |
| `t:Camera player` | Cameras with `player` in the name or in a tag |

- Letter case does not matter for English letters.
- Several words must all match.
- Put text with spaces in quotes to find it as a whole: `tag:"main player"`.
- Component names are written with or without quotes: `t:SpriteRenderer` and
  `t:"Sprite Renderer"` are the same.
- A part of a component name works too: `t:collider` finds every collider. When
  the scene has a component with exactly this name, only that component is
  found: `t:Rigidbody` does not show Rigidbody 2D.

## Choose a component from the list

![List of components in the Hierarchy](../images/hierarchy-filter.png)

The arrow next to the field lists the components and scripts used in the scene,
with the number of entities that have them. Choosing one adds it to the search;
**All** removes it. The rest of the search stays as it was.

**X** clears the search.
