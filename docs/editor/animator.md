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

## Characters with a skeleton

Animations of 3D models come from the model file. `.gltf`, `.glb` and `.fbx`
files with a skeleton are supported.

1. Put the model into `resources` and add it to the scene.
2. Select the model in the Assets window. **Animations** in the Inspector lists
   the animations of the file and their length.
3. Click **Create Animator Controller**. The editor creates a clip for every
   animation and a controller with a state for each of them, next to the model.
   **Create** in a row makes only the clip of that animation.
4. Add an **Animator** to the entity with the model and choose the controller.
5. Open the Animator window and connect the states with
   [transitions](#transition). They blend the poses of the skeleton.

Such a clip refers to the model file and does not copy the bones. When you
export the model again with the same animation names, the clips use the new
animation. The clip can also have its own [events](#events), for example for
footsteps, and curves for properties of the entity.

The Animator moves the model of its own entity. When the entity has no model
with a skeleton, it uses the first one among its children, so the character can
be a child of an entity with the collider and the scripts.

### Animations in separate files

The clips can come from another file. When both skeletons have the same bone
names, the animation is copied bone by bone. Bones without a match keep their
initial pose.

When the names differ, humanoid characters can still share animations, see the
next section.

### Humanoid characters

The animation of one humanoid model plays on another, even when the bones have
other names, other proportions or another initial pose. The editor finds the
hips, spine, head, arms and legs by their names and their place in the skeleton.
Names from Mixamo, Blender, Unreal Engine and similar programs are recognised.

Select the model in the Assets window to see the result under **Rig** in the
Inspector:

| Animation Type | Result |
|---|---|
| **Auto** | Copies the animation by bone names when they match, otherwise transfers it between humanoids |
| **Generic** | Always matches bones by name. Use it for animals and machines |
| **Humanoid** | Always transfers the animation from another humanoid model by the role of each bone |

**Bones** lists the human bones and the bones of the model. Those with `*` are
required. Correct a wrong bone in its list; **Map Automatically** discards your
changes. The settings are saved next to the model in a `.meta` file; commit it
together with the model.

The movement of the hips is scaled by the length of the legs, so the steps of a
small character are shorter. Fingers and shoulders move only if both models have
them. The arms and legs keep the directions of the original animation, so a hand
that touches the body on one character may not touch it on another. Correct it
with [IK](../sdk/animation.md#ik).

### Root motion

Animations of walking often move the character away from its place. Turn on
**Apply Root Motion** in the Animator component, and this movement moves the
entity itself. It then covers the same distance as the feet do. Without it the
entity stays in place and only the model moves.

A clip of a model chooses what stays in the pose instead of moving the entity:

| Property | Description |
|---|---|
| **Bake Rotation Into Pose** | Turns of the hips do not turn the entity |
| **Bake Height Into Pose** | Movement up and down does not move the entity; on by default |
| **Bake Movement Into Pose** | Horizontal movement does not move the entity. Turn it on for idle animations that shift slowly |

Root motion is taken from the first layer. In a blend tree it is mixed with the
same weights as the poses. A script can change it, see
[Root motion](../sdk/animation.md#root-motion).

### Limits

- A skeleton has up to 255 nodes, and a vertex follows up to four bones.
- Bone names longer than 31 characters are cut.
- Poses are calculated on the processor, so the number of vertices of animated
  characters matters. Use **Cull Completely** for characters that are often out
  of view.
- Morph targets are not imported.
- Use a box or a capsule collider for characters. A mesh collider is slow and may
  not follow the animation.
- A model whose vertices were changed with the Vertex Gizmo is not animated.

## Animation window

The top row has **Preview**, the playback buttons, the **Record** button, the current frame
and the list of clips. Properties are on the left, keys are on the right.

![Animation window](../images/animation-window.png)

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

![Animator window](../images/animator-window.png)

- The orange state is the default one; it plays first.
- **Entry** leads to the default state.
- Transitions from **Any State** can happen in any state.
- A transition to **Exit** goes back to Entry.

| Action | How |
|---|---|
| Add a state | Right-click the empty space > **Create State** |
| Add a state that blends several clips | Right-click the empty space > **Create State** > **From New Blend Tree** |
| Add a sub-state machine | Right-click the empty space > **Create Sub-State Machine** |
| Open a blend tree or a sub-state machine | Double-click it; the path above the graph leads back |
| Move a state into a machine | Drag it onto the machine, or onto **(Up)** to take it out |
| Add a transition | Right-click a state > **Make Transition**, then click the target |
| Change the default state | Right-click a state > **Set as Layer Default State** |
| Delete the selection | `Delete` |
| Show everything | `A` or `F` |

During Play the window shows the active state and how far it has played.

### State

| Property | Description |
|---|---|
| **Motion** | Clip or [blend tree](#blend-tree) the state plays |
| **Speed** | Playback speed; **Multiplier** takes it from a parameter |
| **Cycle Offset** | Where the clip starts |
| **Write Defaults** | Properties the clip does not animate return to their initial values |
| **Tag** | Text for `Animator::GetCurrentStateTag` |

### Blend tree

A blend tree plays several clips at once and mixes them by the value of
parameters. The usual example is a character that goes from standing to walking
and running as `Speed` grows.

1. Add a `Speed` parameter of the type Float.
2. Right-click the empty space > **Create State** > **From New Blend Tree**, and
   double-click the new state.
3. In the Inspector add the clips with `+`: idle, walk, run.
4. Turn off **Automate Thresholds** and set the threshold of each clip to the
   speed it fits, for example `0`, `1.5` and `4`.
5. Drag the red line or the slider to see the weights of the clips. During Play
   they show the values of the selected character.

![Blend tree in the Inspector](../images/blend-tree-inspector.png)

![Weights of a blend tree in the Animator window](../images/blend-tree.png)

| Blend Type | Use |
|---|---|
| **1D** | One parameter: speed, slope, turn |
| **2D Simple Directional** | Two parameters; one clip for each direction, such as forward, back, left, right |
| **2D Freeform Directional** | The same, with several clips in one direction, such as walk and run forward |
| **2D Freeform Cartesian** | Two parameters that are not a direction, such as speed and turn |
| **Direct** | Every clip has its own parameter with its weight, for example for the face |

In the 2D types each clip has a point; drag it in the diagram or enter **X** and
**Y**. **Speed** in the list is the playback speed of a clip; a negative value
plays it backwards. A clip in a tree can itself be another blend tree.

Clips of different length are played so that they start and end together. For
smooth walking and running the same foot must touch the ground at the same part
of each clip.

### Sub-state machine

A sub-state machine keeps several states in one node, for example all attacks. It
has its own Entry, Any State and Exit.

![The Actions node is a sub-state machine](../images/animator-sub-state.png)

- A transition to the machine starts from its Entry: the first Entry transition
  whose conditions are true, or the default state.
- **Exit** inside the machine leaves it. The next state is chosen by transitions
  from the machine; without them the parent machine starts from its own Entry.
- To connect a state to a state in another machine, make a transition to the
  machine or to **(Up)** and choose the state in the menu.
- States in different machines may have the same name. A script then names them
  with the machine: `Attacks.Punch`.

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

**Mask** limits the layer to some bones of a
[character with a skeleton](#characters-with-a-skeleton). Choose the bones in the
list; their children are included. With the arm in the mask, a character waves
while the first layer makes it walk. Without a mask the layer affects the whole
skeleton. In a layer with a mask, leave the default state empty when the layer
should do nothing most of the time.

**IK Pass** calls `OnAnimatorIK()` of the scripts of the entity for this layer, see
[IK](../sdk/animation.md#ik).

## Animator component

| Property | Description |
|---|---|
| **Controller** | The controller file |
| **Update Mode** | **Normal**; **Animate Physics** updates in the fixed step; **Unscaled Time** ignores the time scale, for pause menus |
| **Culling Mode** | **Always Animate**, or **Cull Completely** to stop while the entity is not visible |
| **Speed** | Playback speed of the whole controller |
| **Apply Root Motion** | Movement of the animation moves the entity, see [Root motion](#root-motion) |

An Animator from an older version keeps its controller inside the scene.
**Convert to Assets** saves it as `.controller` and `.anim` files.

Controlling the Animator from scripts is described in
[Animation](../sdk/animation.md).
