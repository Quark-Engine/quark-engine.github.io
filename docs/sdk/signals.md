# Signals and Events

Scripts can tell each other that something happened without knowing who
listens. There are three ways:

| Way | Use it when |
|---|---|
| `CSignal` | The listener has the script that sends: a button, a door, a boss |
| `EventBus` with a struct | The sender and the listener do not know each other, and there is data |
| `EventBus` with a name | The same, with a text or without data |

## CSignal

A signal is a public member of the script that sends it. The types in `<>` are
the data it carries.

```cpp
class Health : public IScript
{
public:
    CSignal<int> m_OnDamaged;
    CSignal<> m_OnDied;
    int m_Health = 100;

    void Damage(int amount)
    {
        m_Health -= amount;
        m_OnDamaged.Emit(amount);
        if (m_Health <= 0)
        {
            m_OnDied.Emit();
        }
    }
};
```

```cpp
void OnStart() override
{
    CScriptEntity* pPlayer = Scene::FindEntityByName("Player");
    if (Health* pHealth = pPlayer ? pPlayer->GetScript<Health>() : nullptr)
    {
        pHealth->m_OnDamaged.Connect([this](int amount) { Shake(amount); });
        pHealth->m_OnDied.Connect([this]() { ShowGameOver(); });
    }
}
```

| Function | Description |
|---|---|
| `Connect(callback)` | Adds a listener and returns its id |
| `Disconnect(id)` | Removes a listener |
| `Emit(values...)` | Calls the listeners immediately, in the order they connected |
| `Clear()` | Removes all listeners |
| `GetListenerCount()` | Number of listeners |

## Events with a struct

Declare a struct in a header both scripts include. The struct is the event:
there is no name to misspell and the fields have types.

```cpp
struct SEnemyDied
{
    int m_Score = 0;
    Vec3 m_Position;
};
```

```cpp
EventBus::Subscribe<SEnemyDied>([this](const SEnemyDied& event)
{
    m_Score += event.m_Score;
    Scene::Instantiate(m_CoinPrefab, event.m_Position);
});
```

```cpp
EventBus::Emit(SEnemyDied{ 100, m_Entity->GetWorldPosition() });
```

## Events with a name

```cpp
EventBus::Subscribe("DoorOpened", [this](const std::string& payload)
{
    Debug::Log("Opened: " + payload);
});

EventBus::Emit("DoorOpened", "Cellar");
```

| Function | Description |
|---|---|
| `Subscribe(name, callback)`, `Subscribe<T>(callback)` | Adds a listener and returns its id |
| `Unsubscribe(id)` | Removes a listener |
| `Emit(name, payload)`, `Emit(event)` | Calls the listeners immediately, in the order they subscribed |
| `Clear()` | Removes all listeners of all scripts, those of signals too |

## Lifetime

- A listener added by a script is removed when that script is destroyed, so
  capturing `this` is safe.
- A signal removes its listeners when its script is destroyed.
- Listeners may be added and removed inside a callback. A listener removed
  during `Emit` is not called any more.
- All listeners are removed when play mode starts or stops.
