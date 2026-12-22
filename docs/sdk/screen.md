# Screen and Cursor

## Size

```cpp
const Vec2 center = { Screen::GetWidth() * 0.5f, Screen::GetHeight() * 0.5f };
```

| Function | Description |
|---|---|
| `GetWidth()`, `GetHeight()` | Size of the game picture in pixels |
| `GetAspectRatio()` | Width divided by height |
| `GetDisplayWidth()`, `GetDisplayHeight()` | Size of the monitor |
| `GetRefreshRate()` | Refresh rate of the monitor in hertz |

## Window

| Function | Description |
|---|---|
| `SetResolution(width, height)` | Size of the window |
| `SetResolution(width, height, mode)` | Size and mode |
| `SetWindowMode(mode)`, `GetWindowMode()` | `EWindowMode::WINDOWED`, `MAXIMIZED` or `FULLSCREEN` |
| `SetFullscreen(fullscreen)`, `IsFullscreen()` | Short form for fullscreen |

Fullscreen uses the resolution of the monitor; the size you set is used when
the game returns to a window.

```cpp
void ApplySettings()
{
    Screen::SetResolution(PlayerPrefs::GetInt("Width", 1280), PlayerPrefs::GetInt("Height", 720));
    Screen::SetWindowMode(PlayerPrefs::GetInt("Fullscreen", 0) != 0 ? EWindowMode::FULLSCREEN
                                                                    : EWindowMode::WINDOWED);
}
```

The window functions work in a built game. In the editor they do not change the
editor window; `GetWindowMode()` returns the mode you set, so a settings menu
can be tested there.

## Cursor

| Function | Description |
|---|---|
| `Input::SetCursorLocked(locked)` | Locks the cursor for mouse-look |
| `Input::SetCursorVisible(visible)` | Shows or hides it |
| `Input::SetCursorShape(shape)` | Changes its picture in a built game |

`ECursorShape` has `ARROW`, `TEXT`, `CROSSHAIR`, `HAND`, `MOVE`, `RESIZE_X`,
`RESIZE_Y` and `NOT_ALLOWED`. The shape stays until you set another one.
