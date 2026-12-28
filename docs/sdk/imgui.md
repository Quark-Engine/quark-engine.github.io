# Dear ImGui in Scripts

Scripts can draw [Dear ImGui](https://github.com/ocornut/imgui) windows over
the game: debug panels, cheat menus, live tuning of values. The whole ImGui API
is available, with its default blue style and font. The game has its own ImGui
context, so nothing you do there changes the editor.

## First window

```cpp
#include "QuarkEngine/SDK.h"

#include <imgui/imgui.h>

class DebugPanel : public IScript
{
public:
    float m_Speed = 5.0f;
    bool m_GodMode = false;

    void OnImGui() override
    {
        ImGui::Begin("Debug");
        ImGui::Text("FPS: %.0f", ImGui::GetIO().Framerate);
        ImGui::SliderFloat("Speed", &m_Speed, 0.0f, 20.0f);
        ImGui::Checkbox("God mode", &m_GodMode);
        ImGui::End();
    }
};
```

There is nothing to install or enable: the header ships with the engine.

![ImGui window in the Game view](../images/imgui-window.png)

## When to draw

`OnImGui()` runs once per frame, also while the game is paused. The ImGui frame
is open from before `OnUpdate()` until the end of the frame, so ImGui calls
work in `OnUpdate()` and `OnLateUpdate()` as well.

In the editor the windows appear in the Game view during Play.

## Input

While the mouse is over an ImGui window, or a text field has the keyboard, the
game does not get that input: `Input::IsMouseButtonPressed` and the key
functions return `false`. A click on a slider does not fire the player's gun.

ImGui needs a visible cursor. If the game locks it, unlock it while the panel is
open:

```cpp
void OnUpdate(float deltaTime) override
{
    if (Input::IsKeyPressed(Key::F1))
    {
        m_Open = !m_Open;
        Input::SetCursorLocked(!m_Open);
    }
}
```

## Style

Change the style in `OnStart()`. It is reset to the default on the next Play:

```cpp
void OnStart() override
{
    ImGui::StyleColorsLight();
    ImGui::GetStyle().WindowRounding = 6.0f;
}
```

## Turning ImGui off in a release build

**Edit > Project Settings > Graphics > Runtime ImGui** decides whether the built game has the
ImGui layer. It is on by default. When it is off, `OnImGui()` is not called and
ImGui windows are not drawn, so debug panels can stay in the code of a release.

The setting is used only by built games. In the editor ImGui always works.
