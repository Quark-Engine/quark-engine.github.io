# Saving the Game

`SaveGame` writes the whole game to a slot and brings it back with one call:

```cpp
class CQuickSave : public IScript
{
public:
    void OnUpdate(float deltaTime) override
    {
        if (Input::IsKeyPressed(Key::F5))
        {
            SaveGame::Save("quick");
        }
        if (Input::IsKeyPressed(Key::F9) && SaveGame::HasSave("quick"))
        {
            SaveGame::Load("quick");
        }
    }
};
```

For settings and records that do not belong to one save, such as the volume or
the best score, use `PlayerPrefs`.

## What is saved

- Every entity with its components, also the ones created while playing.
  Destroyed entities stay destroyed.
- Script fields listed in `QUARK_PROPERTIES` and public fields shown in the
  inspector.
- Values that scripts add in `OnSave()`.
- Velocities of rigidbodies, and states and parameters of animators.
- Additively loaded scenes, entities marked with `DontDestroyOnLoad`, the
  [persistent data](scene.md#persistent-data) of `SceneManager` and the time
  scale.

Timers, tweens, coroutines, particles and the position of playing sounds are
not saved. Start them again in `OnLoad()`.

A save holds a copy of the level, not a link to it. When you change a scene in
an update of the game, old saves of that scene keep its old layout.

## Values of your own

Private fields, lists and pointers to entities are not saved automatically.
Store them in `OnSave()` and read them in `OnLoad()`:

```cpp
void OnSave(CSaveData& data) override
{
    data.SetInt("Coins", m_Coins);
    data.SetStringList("Inventory", m_vItems);
    data.SetEntity("Target", m_pTarget);
}

void OnLoad(const CSaveData& data) override
{
    m_Coins = data.GetInt("Coins", 0);
    m_vItems = data.GetStringList("Inventory");
    m_pTarget = data.GetEntity("Target");
}
```

| Setter and getter | Value |
|---|---|
| `SetBool`, `GetBool` | `bool` |
| `SetInt`, `GetInt` | `int` |
| `SetFloat`, `GetFloat` | `float` |
| `SetString`, `GetString` | `std::string` |
| `SetVec3`, `GetVec3` | `Vec3` |
| `SetColor`, `GetColor` | `Color` |
| `SetEntity`, `GetEntity` | An entity of the scene, or null |
| `SetIntList`, `GetIntList` | `std::vector<int>` |
| `SetFloatList`, `GetFloatList` | `std::vector<float>` |
| `SetStringList`, `GetStringList` | `std::vector<std::string>` |

Every script has its own values, so two scripts can use the same key. A getter
returns its default value when the key is missing, so saves made before you
added a value still load.

Use `SetEntity` for entities instead of their ids: ids change when other
entities are destroyed.

## Loading

`Load` works at the end of the frame, in this order:

1. Scripts of the old scene receive `OnDestroy()`. Entities marked with
   `DontDestroyOnLoad` are replaced too.
2. Entities of the save appear, and their scripts receive `OnCreate()` and
   `OnStart()`.
3. Fields and components get their saved values again, so `OnStart()` cannot
   spoil them, for example by setting the health to its maximum.
4. Scripts receive `OnLoad()`.

`OnStart()` runs as usual, so code that finds entities and subscribes to events
needs no changes. Skip only the work whose result is already in the save:

```cpp
void OnStart() override
{
    if (!SaveGame::IsLoading())
    {
        SpawnEnemies();
    }
}
```

During a load `OnStart()` sees the saved scene, not the original one. A value
that it remembers from the scene, such as the position where the player started,
has to be saved as well:

```cpp
void OnStart() override
{
    m_SpawnPosition = m_Entity->GetWorldPosition();
}

void OnSave(CSaveData& data) override
{
    data.SetVec3("SpawnPosition", m_SpawnPosition);
}

void OnLoad(const CSaveData& data) override
{
    m_SpawnPosition = data.GetVec3("SpawnPosition", m_SpawnPosition);
}
```

The time scale is saved too. When the player saves from a pause menu, the game
loads paused with the menu open. To continue at once, close the menu in
`OnLoad()`:

```cpp
void OnLoad(const CSaveData& data) override
{
    m_pMenu->SetActive(false);
    Time::SetTimeScale(1.0f);
}
```

## List of saves

```cpp
for (const SSaveSlot& slot : SaveGame::GetSlots())
{
    Debug::Log(slot.m_Name + ": " + slot.m_Description + ", " + slot.m_SceneName);
}
```

| Function | Description |
|---|---|
| `Save(slot, description)` | Saves at the end of the frame; the description is optional |
| `Load(slot)` | Loads at the end of the frame |
| `HasSave(slot)` | Whether the slot has a save |
| `Delete(slot)` | Deletes the save |
| `GetSlots()` | Name, description, scene and time of every save, the newest first |
| `IsLoading()` | Whether a save is being loaded now |

A slot name becomes a file name: letters of any language, digits, spaces, `-`
and `_` are fine, `/`, `:` and `?` are not. `Save` and `Load` return `false`
when the request cannot be accepted, for example when there is no such save.

`Save` may be followed by `SceneManager::LoadScene` in the same frame: the game
is saved first.

## Errors

A new save replaces the old one only after it is completely written, so a full
disk or a crash does not damage it. When a file cannot be written or read, the
current game goes on, the reason appears in the console, and `EventBus` sends an
event with the name of the slot:

```cpp
EventBus::Subscribe(SaveGame::SAVED_EVENT, [this](const std::string& slot)
{
    UI::SetText(m_pStatus, "Saved");
});
EventBus::Subscribe(SaveGame::FAILED_EVENT, [this](const std::string& slot)
{
    UI::SetText(m_pStatus, "Something went wrong with " + slot);
});
```

## Files

Saves are `.save` files in the `saves` folder of
`Application::GetPersistentDataPath()`. In the editor they stay after Play stops.

The [in-game console](console.md) has the commands `save <slot>`, `load <slot>`
and `load`, which lists the saves.
