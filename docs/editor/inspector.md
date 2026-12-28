# Component Menu in the Inspector

Every component in the Inspector has a menu. Click **...** on its header, or
right-click the header.

| Item | What it does |
|---|---|
| **Reset** | Returns the values of the component to the defaults |
| **Remove Component** | Removes the component from the entity |
| **Move Up**, **Move Down** | Changes the order of the components |
| **Copy Component** | Remembers the component with all its values |
| **Paste Component As New** | Adds the copied component to the entity |
| **Paste Component Values** | Replaces the values of this component with the copied ones |

An item is gray when it cannot be used on this component. `Ctrl` + `Z` undoes
Reset and both kinds of paste.

![Menu of a component](../images/inspector-component-menu.png)

## Copy values to another entity

1. Open the menu of the component and choose **Copy Component**.
2. Select another entity.
3. When it already has this component, open the menu of that component and
   choose **Paste Component Values**. When it does not, open the menu of any
   component and choose **Paste Component As New**.

Values can only be pasted into a component of the same type, and script values
only into the same script. An entity has one component of each type, so
**Paste Component As New** is gray when the entity already has it.

## Several entities

Reset and paste work on every selected entity at once. Reset and
**Paste Component Values** skip the entities that do not have the component. One undo
returns all of them.

## Keep values from Play

Changes made during Play are lost when you stop. To keep them, copy the
component while the game is running, stop the game and paste the values.

## Reset

- A script returns to the values written in its header.
- A component that was turned off stays off.
- Reset is not available for a Mesh.

## References to entities

A copied field that points to an entity, such as the target of a script, points
to the same entity after pasting. In another scene the entity is found by its
name; the field is left empty when there is no entity with that name.
