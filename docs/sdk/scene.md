# Scenes

## Finding entities

```cpp
CScriptEntity* pPlayer = Scene::FindEntityByName("Player");
CScriptEntity* pTarget = Scene::FindEntityById(m_Target.m_EntityId);
std::vector<CScriptEntity*> enemies = Scene::FindEntitiesWithTag("Enemy");
```

Each call scans the scene, so look entities up in `OnStart()` and keep the
handles instead of searching every frame.

## Creating entities

| Function | Description |
|---|---|
| `Scene::CreateEntity(name, position)` | Empty entity with a transform |
| `Scene::CreatePrimitive(type, name, position, scale)` | Cube, sphere, cone, cylinder, torus, hemisphere or capsule |
| `Scene::Instantiate(pEntity)` | Copy of an entity with all its components |
| `Scene::Instantiate(pEntity, position, rotation)` | Copy placed at a position |
| `Scene::Instantiate(prefabPath or SAssetRef)` | Prefab spawned from a file |
| `Scene::Instantiate(prefab, position, rotation)` | Prefab placed at a position |

New entities are added at the end of the scene. Names get a numeric suffix
when they are taken. Scripts of cloned entities and prefabs receive
`OnCreate()` and `OnStart()` before `Instantiate` returns.

`Instantiate(pEntity)` copies only the entity itself, not its children; use a
prefab to spawn a hierarchy.

```cpp
class Spawner : public IScript
{
public:
    SAssetRef m_Prefab;

    QUARK_PROPERTIES(QUARK_FIELD(m_Prefab))

    void OnStart() override
    {
        InvokeRepeating(0.0f, 2.0f, [this]()
        {
            Scene::Instantiate(m_Prefab, m_Entity->GetWorldPosition());
        });
    }
};
```

## Destroying entities

`Scene::Destroy(pEntity)` or `Scene::Destroy(entityId)` destroys the entity and
all its descendants at the end of the frame. Until then:

- their components are disabled, so they are no longer drawn or simulated;
- `FindEntityByName`, `FindEntityById`, `FindEntitiesWithTag` and
  `GetChildren` no longer return them;
- their scripts get no more update, physics or UI callbacks, but their timers
  and event subscriptions stay active.

After `OnLateUpdate`, `OnDestroy()` is called on their scripts and the entities
are removed. The timers and event subscriptions of those scripts are removed
with them.

A script may destroy its own entity and keep using `m_Entity` for the rest of
the callback:

```cpp
void OnTriggerEnter(CScriptEntity* pOther) override
{
    if (pOther->HasTag("Player"))
    {
        Scene::Destroy(m_Entity);
        Debug::Log("Picked up " + m_Entity->GetName());
    }
}
```

Entity ids are scene indices, so the entities after removed ones are
renumbered. Stored ids may then refer to other entities; handles keep pointing
at their entity.

## Loading scenes

```cpp
SceneManager::LoadScene("scenes/level2.json");
```

| Function | Description |
|---|---|
| `LoadScene(path)` | Replaces the active scene |
| `ReloadScene()` | Reloads the active scene from its file |
| `GetActiveSceneName()`, `GetActiveScenePath()` | The active scene |
| `GetSceneCount()`, `GetScenePath(index)`, `GetSceneList()` | Scene files of the project |
| `DontDestroyOnLoad(pEntity)` | Keeps an entity when another scene loads |

When called from a script, `LoadScene` loads the scene at the end of the
current frame. Scripts of the old scene receive `OnDestroy()`. Entities marked
with `DontDestroyOnLoad`, such as a game manager or music player, are carried
over.

Every `.json` file in the project folder except the project file is listed as
a scene, with paths relative to the project.

## Persistent data

`SceneManager` keeps a small key-value store for data that must survive a
scene change, such as the score or the selected level:

```cpp
SceneManager::SetInt("Score", m_Score);
SceneManager::LoadScene("scenes/results.json");

const int score = SceneManager::GetInt("Score", 0);
```

| Function | Description |
|---|---|
| `SetString/SetInt/SetFloat/SetBool(key, value)` | Store a value |
| `GetString/GetInt/GetFloat/GetBool(key, default)` | Read a value, or `default` when missing |
| `HasKey(key)` | Whether the key holds a value of any type |
| `RemoveKey(key)` | Removes the key from all types |
| `ClearPersistentData()` | Removes everything |

The data lives in memory for the current play session: it survives
`LoadScene`, is cleared when play mode starts or stops, and is not written to
disk. Each type has its own store, so the same key can hold a string and an int
at the same time.
