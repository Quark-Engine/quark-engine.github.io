# Animator in the Editor

The Animator plays sprite animations on an entity with a Sprite Renderer. Add
it with **Add Component > Animation > Animator**. Without a Sprite Renderer on
the same entity the inspector shows a warning and nothing is drawn.

## Clips

A clip is a list of frames from a sliced sprite sheet. **Add Clip** adds one
that shows the Sprite Renderer's current sprite; **Remove Clip** removes the
selected clip and every transition that leads to it or from it. Click a clip
in the list to edit it:

| Property | Description |
|---|---|
| **Name** | Name shown in transitions and used by `Animator::Play` |
| **Sprite** | Sheet the frames come from; **Sprite Renderer's** uses the sheet of the Sprite Renderer |
| **Frames Per Second** | Playback rate, `0.1` to `120` |
| **Loop** | Whether the clip starts over after its last frame |

The frames show as thumbnails below. Click a thumbnail to pick another sprite
for that frame, right-click it to remove it. **+** adds the next sprite of the
sheet, and **Use All Sprites** replaces the frames with every sprite of the
sheet in order. A frame can repeat: `0, 1, 0, 2` is a valid clip.

**Default Clip** is the clip that plays when Play starts. **Speed** multiplies
the playback rate of every clip.

## Parameters

Parameters are values that scripts set and transitions read. **Add Parameter**
adds a Float; pick another type in the combo box.

| Type | Use |
|---|---|
| **Float** | Speeds, distances |
| **Int** | Counters, states by number |
| **Bool** | Flags that stay set, such as Grounded |
| **Trigger** | One-off events, such as Jump; cleared when a transition uses it |

The field next to the type is the value the parameter starts with. Renaming a
parameter renames it in every condition; removing it removes the conditions
that use it.

## Transitions

A transition moves from one clip, or from **Any State**, to another clip.
**Add Transition** adds one from the selected clip.

- **Exit Time** makes the transition wait until the clip has played that many
  times: `1` is once, `0.5` is halfway. Transitions without conditions always
  wait for it.
- **Add Condition** adds a check on a parameter. All conditions of a transition
  must be true. Bool and Trigger parameters use If or If Not; Float uses
  Greater or Less; Int also allows Equals and Not Equal.

Transitions are checked from the top of the list every frame, Any State first,
and the first one that passes is taken. For example, a platformer character
might use:

| From | To | Exit Time | Conditions |
|---|---|---|---|
| Idle | Run | off | Speed Greater 0.1 |
| Run | Idle | off | Speed Less 0.1 |
| Any State | Jump | off | Jump If |
| Jump | Idle | 1 | none |

## Preview

**Preview** plays the selected clip in the Scene view, following transitions
with the default parameter values, so a clip that waits for its exit time
moves on as it will in the game. The line below the button shows the playing
clip and sprite. Click another clip to preview it, or **Stop Preview** to
stop. Preview also stops when the entity is deselected or Play starts.

The preview does not change the scene: the Sprite Renderer keeps its sprite,
nothing is marked as modified, and undo is unaffected. Edits to the Animator
are undoable like other inspector edits.
