# Console

`Console` adds commands and variables to the in-game console. Players and
testers type them in a built game; scripts can run and read them too.

## Opening the console

In a built game the console opens with the key set in **Edit > Project
Settings > Graphics > Console Key**: `` ` `` by default, or F1–F4, F10, F12 or
Insert. **Runtime Console** in the same section turns the console on or off for
builds.

| Key | Action |
|---|---|
| Console Key | Opens or closes the console |
| Enter | Runs the line |
| Up / Down | Recalls earlier lines, up to 100 |
| Tab | Completes a command or variable name; with several matches it completes their common start and lists them |

While the console is open the game does not update and the mouse cursor is
unlocked. Besides command output, the console shows the engine and script log.

![Console in the game](../images/game-console.png)

## Built-in commands

| Command | Description |
|---|---|
| `help` | Lists every command and variable |
| `help <name>` | Describes one command or variable |
| `echo <text>` | Prints the text |
| `clear` | Clears the console |
| `fps` | Frames per second and frame time |
| `scene` | Name and path of the active scene |
| `scene <name or path>` | Loads a scene |
| `save <slot>` | [Saves the game](saving.md) |
| `load` | Lists the saves |
| `load <slot>` | Loads a save |
| `timescale` | Prints the time scale |
| `timescale <x>` | Sets the time scale: `0` stops time, `1` is normal |
| `vsync` | Prints whether vertical sync is on |
| `vsync on`, `vsync off` | Turns vertical sync on or off |
| `stats` | FPS, draw calls, triangles, entity count and process memory |
| `quit` | Closes the game |

### Turning built-in commands off

Players can cheat with commands such as `scene` and `timescale`. To remove the
built-in commands from builds, clear **Edit > Project Settings > Graphics >
Built-in Commands**. `help`, `echo`, `clear` and the commands of your scripts
keep working.

To remove only some of them, use `UnregisterCommand` in a script of the first
scene. A removed command stays removed until the game is restarted:

```cpp
void OnStart() override
{
    Console::UnregisterCommand("scene");
    Console::UnregisterCommand("timescale");
}
```

`RegisterCommand` with the name of a built-in command replaces it.

### Names and arguments

Names ignore case: `FPS` and `fps` are the same command. Arguments are
separated by spaces; text in double quotes is one argument, and `\"` is a quote
inside it.

## Commands

```cpp
void OnStart() override
{
    Console::RegisterCommand(
        "give",
        [this](const std::vector<std::string>& vArgs)
        {
            if (vArgs.empty())
            {
                Console::Print("Usage: give <item> [count]");
                return;
            }
            const int count = vArgs.size() > 1 ? std::atoi(vArgs[1].c_str()) : 1;
            m_Inventory.Add(vArgs[0], count);
            Console::Print("Gave " + std::to_string(count) + " " + vArgs[0]);
        },
        "Gives an item: give <item> [count]");
}
```

| Function | Description |
|---|---|
| `RegisterCommand(name, callback, help)` | Adds a command, or replaces one with the same name. `callback` gets the arguments after the name; `help` is the line `help` shows. Returns `false` when the name has spaces, is taken by a variable, or `callback` is empty |
| `UnregisterCommand(name)` | Removes a command, including a built-in one |
| `Execute(line)` | Runs a line as if it was typed. Returns `false` when no command or variable has that name |
| `Print(text)` | Writes a line to the console |
| `IsOpen()` | Whether the console is open; use it to ignore game input while the player types |

## Variables

Variables (cvars) are named values that the console and scripts both read and
change.

```cpp
void OnStart() override
{
    Console::RegisterVariable("god_mode", "0", "Player takes no damage");
    Console::RegisterVariable("player_speed", "5", "Walk speed in units per second");
}

void OnUpdate(float deltaTime) override
{
    const float speed = Console::GetFloat("player_speed", 5.0f);
    SScriptTransform transform = m_Entity->GetTransform();
    transform.position += transform.GetForward() * speed * deltaTime;
}

void TakeDamage(int amount)
{
    if (!Console::GetBool("god_mode"))
    {
        m_Health -= amount;
    }
}
```

Typing a variable name prints its value; a name followed by a value sets it:

```
> player_speed
player_speed = "5"
> player_speed 12
> god_mode on
```

| Function | Description |
|---|---|
| `RegisterVariable(name, defaultValue, help)` | Adds a variable. If it already exists, its current value is kept |
| `SetVariable(name, value)` | Changes the value |
| `GetVariable(name, fallback)` | The value as text |
| `GetFloat(name, fallback)` | The value as a number; `fallback` when the variable is missing or not a number |
| `GetInt(name, fallback)` | The value as a whole number; `fallback` when the variable is missing or not a whole number |
| `GetBool(name, fallback)` | `1`, `true`, `on` and `yes` are true; `0`, `false`, `off` and `no` are false; anything else gives `fallback` |

Values are stored as text, so any `Get` function reads any variable.

## Lifetime

- A command added by a script is removed when that script is destroyed, for
  example by `Scene::Destroy` on its entity.
- Every command and variable added by scripts is removed when play mode stops.
  Scripts add them again on the next Play.
- A command and a variable cannot share a name.

## In the editor

The game's built-in commands (`fps`, `stats`, `scene` and the rest) exist only
in a built game. In play mode in the editor, `help`, `echo` and script commands
work, and `Console::Print` writes to the editor's [Console](../editor/console.md)
window.
