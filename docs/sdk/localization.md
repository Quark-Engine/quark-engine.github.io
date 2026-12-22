# Localization in Scripts

`Localization` reads the table made in
[Layout > Localization](../editor/localization.md) and switches the language of
the game.

```cpp
Localization::SetLanguage("de");
UI::SetText("Title", Localization::Get("menu.title"));
```

| Function | Description |
|---|---|
| `SetLanguage(code)` | Switches the language; returns false when the table has no such language |
| `GetLanguage()` | Code of the current language |
| `GetLanguages()` | Languages of the table, with `m_Code` and `m_Name` |
| `HasKey(key)` | True when the table has the key |
| `Get(key, arguments)` | Text in the current language |

A text that is not translated is shown in the first language of the table. When
the key does not exist, `Get` returns the key.

## Texts that change with the language

`UI::SetText` shows a fixed text. `UI::SetLocalizedText` gives the element a key,
so the text changes together with the language:

```cpp
UI::SetLocalizedText(m_pTitle, "menu.title");
UI::SetLocalizedText(m_pScore, "hud.score", { std::to_string(m_Score) });
```

The arguments replace `{0}`, `{1}` and so on. With the text `Score: {0}` the
second line shows `Score: 120`.

## Language menu

```cpp
void OnStart() override
{
    std::vector<std::string> vNames;
    int current = 0;
    for (const SLanguage& language : Localization::GetLanguages())
    {
        if (language.m_Code == Localization::GetLanguage())
        {
            current = static_cast<int>(vNames.size());
        }
        vNames.push_back(language.m_Name);
    }
    m_pLanguages = Scene::FindEntityByName("Languages");
    UI::SetDropdownOptions(m_pLanguages, vNames);
    UI::SetDropdownValue(m_pLanguages, current);
}

void OnUIEvent(const std::string& eventName, const std::string& actionName) override
{
    if (eventName == "value_changed" && actionName == "Language")
    {
        const std::vector<SLanguage> vLanguages = Localization::GetLanguages();
        Localization::SetLanguage(vLanguages[UI::GetDropdownValue(m_pLanguages)].m_Code);
    }
}
```

The engine does not save the chosen language. Store it with `PlayerPrefs` and
set it in `OnStart`.
