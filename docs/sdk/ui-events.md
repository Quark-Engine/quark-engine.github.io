# UI

## UI elements

`UI` reads and changes UI elements placed on entities: text, progress bars,
sliders, toggles, input fields and dropdowns. Each function takes the entity with the
element; the overloads that take a name find the entity with
`Scene::FindEntityByName` on every call, so keep the handle for per-frame
updates.

```cpp
UI::SetText("ScoreLabel", "Score: " + std::to_string(m_Score));
UI::SetProgress(m_pHealthBar, m_Health / m_MaxHealth);
```

| Function | Description |
|---|---|
| `SetText(entity, text)`, `GetText(entity)` | Text of a Text component, or value of an Input Field |
| `SetProgress(entity, value)`, `GetProgress(entity)` | Value of a progress bar or slider, clamped to its range |
| `SetSliderValue`, `GetSliderValue` | Value of a slider |
| `SetToggleValue`, `GetToggleValue` | State of a toggle |
| `SetVisible(entity, visible)`, `IsVisible(entity)` | Shows or hides an element |
| `SetColor(entity, color)` | Color of an element |
| `SetDropdownValue`, `GetDropdownValue` | Index of the selected dropdown option |
| `SetSelected`, `GetSelected` | Element selected for the gamepad and the keyboard |
| `SetLocalizedText(entity, key, arguments)` | Text from the localization table, see [Localization](localization.md) |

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

Add calls to an element in the inspector: choose the entity with the script and
type the action name. The event name depends on the element:

| Element | Events |
|---|---|
| Button | `click` |
| Slider, Toggle, Dropdown | `value_changed` |
| Input Field | `value_changed`, `submit`, `end_edit` |

## Input fields

Read the value of an [Input Field](../editor/ui.md#input-field) with
`UI::GetText` and change it with `UI::SetText`. The new value goes through the
content type and the character limit of the field.

```cpp
void OnUIEvent(const std::string& eventName, const std::string& actionName) override
{
    if (eventName == "submit" && actionName == "PlayerName")
    {
        PlayerPrefs::SetString("player_name", UI::GetText(m_pNameField));
    }
}
```

| Function | Description |
|---|---|
| `ActivateInputField(entity)` | Selects the field and starts editing |
| `DeactivateInputField(entity)` | Stops editing and keeps the value |
| `IsInputFieldFocused(entity)` | True while the player edits the field |

Game keys still work while the player types. Check the field before you read
them:

```cpp
if (!UI::IsInputFieldFocused(m_pChatField) && Input::IsKeyPressed(Key::I))
{
    ToggleInventory();
}
```

## Dropdowns

Set the options in the inspector or from a script:

```cpp
void OnStart() override
{
    m_pQuality = Scene::FindEntityByName("Quality");
    UI::SetDropdownOptions(m_pQuality, { "Low", "Medium", "High" });
    UI::SetDropdownValue(m_pQuality, PlayerPrefs::GetInt("quality", 1));
}
```

| Function | Description |
|---|---|
| `SetDropdownOptions(entity, options)` | Replaces the options |
| `GetDropdownOptionCount(entity)` | Number of options |
| `GetDropdownOption(entity, index)` | Text of an option |
| `SetDropdownValue(entity, index)` | Selects an option |
| `GetDropdownValue(entity)` | Selected index, or -1 without options |

`SetDropdownValue` and `SetText` raise `value_changed` only when the value is
different, so it is safe to call them from `OnUIEvent`.

## Events between scripts

Signals and the event bus are described in [Signals and Events](signals.md).
