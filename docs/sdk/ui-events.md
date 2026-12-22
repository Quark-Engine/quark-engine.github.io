# UI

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

## Events between scripts

Signals and the event bus are described in [Signals and Events](signals.md).
