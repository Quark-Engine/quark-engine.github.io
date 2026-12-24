# Pathfinding

`Pathfinding` finds the way over a [Tilemap](tilemaps.md) for 2D games: around
walls, trees and crates, with the A* algorithm. `CPathGrid` is the grid it
works on; it can also be used without a Tilemap.

```cpp
void OnStart() override
{
    m_pWalls = Scene::FindEntityByName("Walls");
    m_Grid = Pathfinding::BuildGrid(m_pWalls);
    Pathfinding::BlockColliders(m_Grid, m_pWalls, LayerMask::GetMask({ "Props" }));
}

void MoveTo(const Vec3& target)
{
    m_vPath = Pathfinding::FindPath(m_Grid, m_pWalls, m_Entity->GetWorldPosition(), target);
    m_NextPoint = 0;
}
```

[Recipes](recipes.md#enemy-that-follows-the-player) has a whole script that
walks along the path.

## Building the grid

| Function | Description |
|---|---|
| `BuildGrid(pTilemap, tiles = EPathTiles::OBSTACLES, margin = 0)` | Makes a grid with the cells of a Tilemap |
| `BlockTiles(grid, pTilemap, pObstacles)` | Blocks the cells covered by the tiles of another Tilemap |
| `BlockColliders(grid, pTilemap, layerMask, cellScale = 0.9f)` | Blocks the cells touched by 2D colliders |

With `EPathTiles::OBSTACLES` painted cells are blocked, which fits a Tilemap
with walls. With `EPathTiles::FLOOR` only painted cells are walkable, which fits
a Tilemap with the ground.

The grid covers the painted area of the Tilemap. `margin` adds cells on every
side, so a path can go around the outer walls.

`BlockColliders` ignores triggers. Put the agents on another layer than the
obstacles, or they block their own cells. A `cellScale` above `1` keeps agents
larger than a cell away from obstacles.

Build the grid once and change its cells when the level changes: building asks
about every cell. A grid has at most 4,000,000 cells; a larger area gives an
empty one.

## Finding a path

`Pathfinding::FindPath(grid, pTilemap, from, to, movement)` takes world
positions and returns the points where the path turns, with the center of the
target cell at the end. The list is empty when there is no way, when the target
is in a blocked cell and when the agent is already in the target cell.

| Movement | Steps |
|---|---|
| `EPathMovement::EIGHT_DIRECTIONS` | Also diagonal, the default. A diagonal step never cuts the corner of an obstacle |
| `EPathMovement::FOUR_DIRECTIONS` | Left, right, up and down |

An agent that stands in a blocked cell can still leave it. For a target that
may be inside an obstacle, look for a free cell next to it first:

```cpp
Vec2i cell = Tilemap::WorldToCell(m_pWalls, target);
if (m_Grid.FindNearestWalkable(cell, 3, cell))
{
    target = Tilemap::GetCellCenterWorld(m_pWalls, cell);
}
```

## Grid without a Tilemap

```cpp
CPathGrid grid({ 0, 0 }, { 20, 10 });
grid.SetWalkable({ 5, 5 }, false);
grid.SetCost({ 6, 5 }, 3.0f);
const std::vector<Vec2i> vPath = grid.FindPath({ 0, 5 }, { 19, 5 });
```

| Function | Description |
|---|---|
| `CPathGrid(min, size)` | Creates a grid; every cell is walkable |
| `SetWalkable(cell, walkable)` | Blocks a cell or frees it |
| `IsWalkable(cell)` | Whether a path may go through a cell; `false` outside the grid |
| `SetCost(cell, cost)` | Makes a cell slower, for example mud. `1` is a normal cell; smaller values are raised to `1` |
| `GetCost(cell)` | Cost of a cell, `0` for a blocked one |
| `FindPath(from, to, movement)` | Every cell of the cheapest path, both ends included |
| `FindNearestWalkable(cell, maxDistance, outCell)` | Finds the closest free cell |
| `Contains(cell)`, `GetMin()`, `GetSize()`, `IsEmpty()` | Area of the grid |
