# Input

`Input` reads the keyboard, mouse, touch screen and gamepads, and the named actions of the
project's input map.

"Down" and "Up" functions describe the current state; "Pressed" and "Released"
are true only on the frame the state changes. Keyboard, wheel and gamepad input
is ignored while the cursor is neither over the game view nor locked to it, so
typing in editor panels does not move the player.

## Keyboard and mouse

```cpp
if (Input::IsKeyPressed(Key::Space))
{
    Jump();
}

if (Input::IsMouseButtonDown(Mouse::Left))
{
    Fire();
}
```

| Function | Description |
|---|---|
| `IsKeyDown(key)`, `IsKeyUp(key)` | Key state |
| `IsKeyPressed(key)`, `IsKeyReleased(key)` | Key went down or up this frame |
| `IsMouseButtonDown/Up/Pressed/Released(button)` | Same for mouse buttons |
| `GetMousePosition()` | Cursor position in window pixels, origin top-left |
| `GetMouseDelta()` | Mouse movement since the last frame, only while the cursor is locked |
| `GetMouseWheelMove()` | Wheel steps this frame, positive when scrolling up |
| `IsViewportHovered()` | Whether the cursor is over the game view |

## Mouse-look

Lock the cursor to read relative movement:

```cpp
void OnStart() override
{
    Input::SetCursorLocked(true);
}

void OnUpdate(float deltaTime) override
{
    const Vec2 delta = Input::GetMouseDelta();
    SScriptTransform transform = m_Entity->GetTransform();
    transform.rotation.y -= delta.x * 0.1f;
    transform.rotation.x = Math::Clamp(transform.rotation.x - delta.y * 0.1f, -89.0f, 89.0f);
}
```

`GetMouseDelta()` returns zero for a few frames after locking and for jumps
longer than 200 pixels, which avoids camera snaps. `SetCursorVisible` shows or
hides the cursor independently.

## Axes

`GetAxis(name)` returns built-in axes:

| Name | Source | Range |
|---|---|---|
| `"Horizontal"` | D/A or Right/Left, else gamepad 0 left stick X | -1 to 1 |
| `"Vertical"` | W/S or Up/Down, else gamepad 0 left stick Y | -1 to 1 |
| `"Mouse X"`, `"Mouse Y"` | `GetMouseDelta()` | pixels |
| `"Mouse ScrollWheel"` | `GetMouseWheelMove()` | steps |

The gamepad is used only while no key of the axis is held, and stick values
within 0.15 of the center count as zero.

## Actions

Actions are named groups of bindings from the project's input map, for example
`Jump` bound to Space and the gamepad A button. Prefer actions to raw keys so
players can rebind them.

```cpp
if (Input::GetActionPressed("Jump"))
{
    Jump();
}

const float move = Input::GetActionAxis("MoveLeft", "MoveRight");
```

| Function | Description |
|---|---|
| `GetActionDown/Pressed/Released(action)` | Action state |
| `GetActionAxis(negative, positive)` | `-1`, `0` or `1` from two actions |
| `RebindActionKey(action, key, slot)` | Bind a key to an action slot |
| `RebindActionMouse(action, button, slot)` | Bind a mouse button |
| `RebindActionGamepad(action, button, gamepad, slot)` | Bind a gamepad button |
| `GetActionBindingName(action)` | Readable list of bindings for menus |
| `SaveBindings()`, `LoadBindings()` | Save or load the player's bindings |
| `ResetBindings()` | Restore the defaults without touching the saved file |

Rebinding changes the bindings until play mode stops; call `SaveBindings()` to
keep them.

## Gamepads

```cpp
if (Input::IsGamepadAvailable(0))
{
    const float steer = Input::GetGamepadAxis(EGamepadAxis::LeftX, 0);
    if (Input::IsGamepadButtonPressed(EGamepadButton::A, 0))
    {
        Input::SetGamepadVibration(0.5f, 0.5f, 0.2f, 0);
    }
}
```

Buttons use the Xbox layout names: `A`, `B`, `X`, `Y`, bumpers, triggers,
D-pad, `Back`, `Start`, `Guide` and the stick presses. Stick axes are in the
range -1 to 1; the Y axes are negative when the stick is pushed up.

## Touch

```cpp
for (int i = 0; i < Input::GetTouchCount(); ++i)
{
    const STouch touch = Input::GetTouch(i);
    if (touch.m_Phase == ETouchPhase::BEGAN)
    {
        Debug::Log("Finger " + std::to_string(touch.m_FingerId) + " touched the screen");
    }
    else if (touch.m_Phase == ETouchPhase::MOVED)
    {
        m_Angle += touch.m_DeltaPosition.x * 0.2f;
    }
}
```

Each `STouch` has the finger id, its position, the movement since the last
frame, the position where the finger first touched, the phase and the pressure.
Positions are in the same pixels as `Input::GetMousePosition()`.

| Phase | Meaning |
|-------|---------|
| `BEGAN` | The finger touched the screen this frame |
| `MOVED` | The finger moved this frame |
| `STATIONARY` | The finger stays on the screen without moving |
| `ENDED` | The finger was lifted this frame |
| `CANCELED` | The system stopped tracking the finger |

A finger keeps its id while it is on the screen. When it is lifted, the next
new finger gets the lowest free id.

`Input::IsTouchSupported()` is true on a device with a touch screen. To test
touch controls without one, turn on **Simulate Touch** in the options of the
Game view: the left mouse button then acts as finger 0.
