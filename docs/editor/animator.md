# Animator and Animation in the Editor

Animation has three parts:

- an **Animation Clip** (`.anim`) stores how properties change over time;
- an **Animator Controller** (`.controller`) stores states and the transitions
  between them; a state plays a clip;
- the **Animator** component on an entity runs a controller.

Clips and controllers are files in the project, so several entities can share
them. The two windows are opened with **Layout > Animation** and
**Layout > Animator**.

## The first animation

1. Select the entity and open the Animation window.
2. Click **Create**. The editor asks for the name of the clip, and adds an
   Animator with a controller when the entity has none.
3. Turn on **Record**, choose a frame, move the entity, then choose another
   frame and move it again.
4. Click the play button of the window to see the result.

## Animation window

The top row has **Preview**, the playback buttons, the **Record** button, the current frame
and the list of clips. Properties are on the left, keys are on the right.

| Action | How |
|---|---|
| Add a property | **Add Property** |
| Add a key | Double-click the row, **Add Key** in the menu, or `K` for all properties |
| Change the current time | Drag the blue line, or click the ruler |
| Move keys | Drag them; drag a box to select several |
| Select all keys | `Ctrl` + `A` |
| Copy, cut, paste keys | `Ctrl` + `C`, `Ctrl` + `X`, `Ctrl` + `V` |
| Delete keys | `Delete` |
| Previous or next frame | `,` and `.` |
| Previous or next key | `Alt` + `,` and `Alt` + `.` |
| Zoom the timeline | Mouse wheel |
| Scroll the timeline | `Shift` + mouse wheel, or drag with the middle mouse button |

`Ctrl` + `V` puts the keys at the blue line, **Paste** in the menu puts them
where you clicked. The distance between the keys stays the same. Keys can be
pasted into another clip; properties it does not have are added. An event is
copied the same way when it is selected.

**Record** writes a key every time you change the entity in the Inspector or
with the gizmo. While you record or preview, the entity shows the animation; its
own values come back when you stop.

A property of a child is stored with its path, so one clip can move the parts
of a whole character. Renaming a child breaks that path.

### Sprite animation

Add **Sprite Renderer.sprite** to change sprites over time. **Fill From Sprite
Sheet** in the menu of the property adds every sprite of the sheet, one per
frame. **Change Sprite...** in the menu of a key picks another sprite.

### Curves

**Curves** at the bottom of the window shows the same keys as curves. Drag a key
up or down to change its value. The menu of a key sets how the curve goes
through it:

| Tangent | Result |
|---|---|
| **Auto** | Smooth |
| **Free Smooth** | Smooth, with handles you can drag |
| **Linear** | Straight line |
| **Constant** | Keeps the value until the next key |

### Events

Right-click the event line above the keys and choose **Add Event**. An event has
a function name and optional Float, Int and String values. The script on the
entity receives it in `OnAnimationEvent`, see
[Animation](../sdk/animation.md#events).

### Clip settings

The settings button has **Samples** (frames per second of the timeline),
**Loop Time** (the clip starts over at its end) and **Cycle Offset** (where a
looped clip starts, from `0` to `1`).

## Animator window

The window shows the controller of the selected entity, or of a controller file
you double-click.

- The orange state is the default one; it plays first.
- **Entry** leads to the default state.
- Transitions from **Any State** can happen in any state.
- A transition to **Exit** goes back to Entry.

| Action | How |
|---|---|
| Add a state | Right-click the empty space > **Create State** |
| Add a transition | Right-click a state > **Make Transition**, then click the target |
| Change the default state | Right-click a state > **Set as Layer Default State** |
| Delete the selection | `Delete` |
| Show everything | `A` or `F` |

During Play the window shows the active state and how far it has played.

### State

| Property | Description |
|---|---|
| **Motion** | Clip the state plays |
| **Speed** | Playback speed; **Multiplier** takes it from a parameter |
| **Cycle Offset** | Where the clip starts |
| **Write Defaults** | Properties the clip does not animate return to their initial values |
| **Tag** | Text for `Animator::GetCurrentStateTag` |

### Transition

| Property | Description |
|---|---|
| **Has Exit Time** | Waits until the clip has played up to the exit time; `1` is once, `0.5` is halfway |
| **Fixed Duration** | The duration is in seconds instead of a part of the clip |
| **Transition Duration** | How long the two clips are blended |
| **Transition Offset** | Where the next clip starts |
| **Interruption Source** | Which transitions may interrupt this one |
| **Can Transition To Self** | Whether an Any State transition may restart the active state |
| **Conditions** | Checks of parameters; all must be true |

A transition needs a condition or an exit time, otherwise it is ignored. When
several transitions are possible, the first in the list is taken.

### Parameters

| Type | Use | Conditions |
|---|---|---|
| **Float** | Speed, distance | Greater, Less |
| **Int** | Counters, numbers of weapons | Greater, Less, Equals, Not Equal |
| **Bool** | Lasting states, such as Grounded | true, false |
| **Trigger** | One-time events, such as Jump; the transition that uses it clears it | set |

### Layers

A layer has its own states and plays over the previous layers of the list. Use
it for something that happens at the same time as walking, such as a blink or a
weapon in the hand. **Weight** says how strong the layer is.

| Blending | Result |
|---|---|
| **Override** | Replaces the values of the previous layers |
| **Additive** | Adds the difference from the first frame |

## Animator component

| Property | Description |
|---|---|
| **Controller** | The controller file |
| **Update Mode** | **Normal**; **Animate Physics** updates in the fixed step; **Unscaled Time** ignores the time scale, for pause menus |
| **Culling Mode** | **Always Animate**, or **Cull Completely** to stop while the entity is not visible |

An Animator from an older version keeps its controller inside the scene.
**Convert to Assets** saves it as `.controller` and `.anim` files.

Controlling the Animator from scripts is described in
[Animation](../sdk/animation.md).
