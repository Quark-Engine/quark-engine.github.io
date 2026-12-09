# UI and Events

## UI elements

`UI` reads and changes UI elements placed on entities: text, progress bars,
sliders, toggles and input fields. Each function takes the entity with the
element; the overloads that take a name find the entity with
`Scene::FindEntityByName` on every call, so keep the handle for per-frame
updates.

```cpp
UI::SetText("ScoreLabel", "Score: " + std::to_string(m_Score));
UI::SetProgress(m_pHealthBar, m_Health / m_MaxHealth);
```

| Function | Description |
|---|---|
| `SetText(entity, text)`, `GetText(entity)` | Text of a text element, or placeholder of an input field |
| `SetProgress(entity, value)`, `GetProgress(entity)` | Value of a progress bar or slider, clamped to its range |
| `SetSliderValue`, `GetSliderValue` | Value of a slider |
| `SetToggleValue`, `GetToggleValue` | State of a toggle |
| `SetVisible(entity, visible)`, `IsVisible(entity)` | Shows or hides an element |
| `SetColor(entity, color)` | Color of an element |

`SetText`, `SetProgress`, `SetVisible` and `SetColor` also accept an entity
name instead of a handle.

## UI callbacks

Buttons and other interactive elements call `OnUIEvent` on the script of their
entity. The action name is set on the element in the inspector, so one script
can handle several buttons:

```cpp
void OnUIEvent(const std::string& eventName, const std::string& actionName) override
{
    if (eventName == "click" && actionName == "StartGame")
    {
        SceneManager::LoadScene("scenes/level1.json");
    }
    else if (eventName == "click" && actionName == "Quit")
    {
        Application::Quit();
    }
}
```

## EventBus

`EventBus` sends named events between scripts that do not know about each
other. An event carries an optional text payload.

```cpp
class ScoreDisplay : public IScript
{
public:
    void OnStart() override
    {
        EventBus::Subscribe("ScoreChanged", [this](const std::string& payload)
        {
            UI::SetText(m_Entity, "Score: " + payload);
        });
    }
};
```

Any other script can then send the event:

```cpp
EventBus::Emit("ScoreChanged", std::to_string(m_Score));
```

| Function | Description |
|---|---|
| `Subscribe(name, callback)` | Calls `callback(payload)` for every emitted event; returns an id |
| `Unsubscribe(id)` | Removes a subscription |
| `Emit(name, payload)` | Calls the subscribers immediately, in subscription order |
| `Clear()` | Removes all subscriptions of all scripts |

A subscription made by a script belongs to it and is removed when the script is
destroyed, so capturing `this` is safe. Subscribers may subscribe or unsubscribe
from inside a callback; a subscriber removed during `Emit` is not called. All
subscriptions are removed when play mode starts or stops.
