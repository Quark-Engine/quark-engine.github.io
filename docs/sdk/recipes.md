# Recipes

Ready scripts for common tasks. Copy one, rename the class and change what you
need. Each script goes to its own `.hpp` file with the usual include guard, and
its `.cpp` file has the include and `REGISTER_SCRIPT(ClassName)`.

## Moving a 3D character

The entity needs a Rigidbody with frozen rotation and a Capsule Collider. Bind
`Jump` in the input map.

```cpp
class PlayerMovement : public IScript
{
public:
    float m_Speed = 5.0f;
    float m_JumpSpeed = 6.0f;

    QUARK_PROPERTIES(QUARK_FIELD(m_Speed), QUARK_FIELD(m_JumpSpeed))

    void OnUpdate(float deltaTime) override
    {
        m_JumpRequested = m_JumpRequested || Input::GetActionPressed("Jump");
    }

    void OnFixedUpdate(float fixedDeltaTime) override
    {
        const Vec3 direction = m_Entity->GetRight() * Input::GetAxis("Horizontal") +
            m_Entity->GetForward() * Input::GetAxis("Vertical");
        const Vec3 move = Math::Normalize({ direction.x, 0.0f, direction.z }) * m_Speed;
        Vec3 velocity = Physics::GetVelocity(m_Entity);
        velocity.x = move.x;
        velocity.z = move.z;
        if (m_JumpRequested && Physics::IsGrounded(m_Entity))
        {
            velocity.y = m_JumpSpeed;
        }
        m_JumpRequested = false;
        Physics::SetVelocity(m_Entity, velocity);
    }

private:
    bool m_JumpRequested = false;
};
```

Key presses are read in `OnUpdate()`, because `OnFixedUpdate()` may not run in
the frame of the press.

## Camera that follows the player

```cpp
class FollowCamera : public IScript
{
public:
    SEntityRef m_Target;
    Vec3 m_Offset = { 0.0f, 4.0f, 7.0f };
    float m_SmoothTime = 0.15f;

    QUARK_PROPERTIES(QUARK_FIELD(m_Target), QUARK_FIELD(m_Offset), QUARK_FIELD(m_SmoothTime))

    void OnStart() override
    {
        m_pTarget = Scene::FindEntityById(m_Target.m_EntityId);
    }

    void OnLateUpdate(float deltaTime) override
    {
        if (!m_pTarget)
        {
            return;
        }
        SScriptTransform transform = m_Entity->GetTransform();
        const Vec3 target = m_pTarget->GetWorldPosition();
        transform.position = Math::SmoothDamp(transform.position, target + m_Offset, m_Velocity, m_SmoothTime, deltaTime);
        transform.rotation = Math::ToEuler(Math::LookRotation(target - transform.position));
    }

private:
    CScriptEntity* m_pTarget = nullptr;
    Vec3 m_Velocity;
};
```

## Shooting

A ray from the camera, damage to what it hits, and a mark at the hit point:

```cpp
struct SHitEvent
{
    CScriptEntity* m_pTarget = nullptr;
    int m_Damage = 0;
};

class Gun : public IScript
{
public:
    int m_Damage = 25;
    float m_Range = 100.0f;
    float m_Interval = 0.15f;

    QUARK_PROPERTIES(QUARK_FIELD(m_Damage), QUARK_FIELD(m_Range), QUARK_FIELD(m_Interval))

    void OnUpdate(float deltaTime) override
    {
        m_Cooldown -= deltaTime;
        if (m_Cooldown > 0.0f || !Input::IsMouseButtonDown(Mouse::Left))
        {
            return;
        }
        m_Cooldown = m_Interval;
        const Vec3 origin = m_Entity->GetWorldPosition();
        SRaycastHit hit;
        if (Physics::Raycast(origin, m_Entity->GetForward(), m_Range, hit, false, m_Entity->GetId()))
        {
            Debug::DrawPoint(hit.m_Point, 0.2f, RED, 1.0f);
            EventBus::Emit(SHitEvent{ hit.m_pEntity, m_Damage });
        }
    }

private:
    float m_Cooldown = 0.0f;
};
```

The enemy listens and compares the target with itself:

```cpp
void OnStart() override
{
    EventBus::Subscribe<SHitEvent>([this](const SHitEvent& event)
    {
        if (event.m_pTarget == m_Entity)
        {
            m_Health -= event.m_Damage;
        }
    });
}
```

## Main menu

Give each button an action name in the inspector and put this script on the
buttons:

```cpp
class MenuButton : public IScript
{
public:
    void OnUIEvent(const std::string& eventName, const std::string& actionName) override
    {
        if (eventName != "click")
        {
            return;
        }
        Tween(m_Entity).Scale(1.1f, 0.08f).Loops(2, ETweenLoop::YOYO);
        if (actionName == "play")
        {
            SceneManager::LoadSceneAsync("scenes/level1.json");
        }
        else if (actionName == "quit")
        {
            Application::Quit();
        }
    }
};
```

## Loading screen

The screen lives in its own scene. It loads the level behind it and starts it
when a key is pressed:

```cpp
class LoadingScreen : public IScript
{
public:
    void OnStart() override
    {
        m_Load = SceneManager::LoadSceneAsync("scenes/level1.json");
        m_Load.SetActivationAllowed(false);
    }

    void OnUpdate(float deltaTime) override
    {
        UI::SetProgress("LoadingBar", m_Load.GetProgress());
        if (m_Load.GetState() == ESceneLoadState::READY)
        {
            UI::SetText("LoadingText", "Press Space");
            if (Input::IsKeyPressed(Key::Space))
            {
                m_Load.SetActivationAllowed(true);
            }
        }
    }

private:
    SSceneLoadOperation m_Load;
};
```

## Checkpoint

A trigger saves the game when the player enters it. The script of the player
loads the last checkpoint after a death:

```cpp
class CCheckpoint : public IScript
{
public:
    bool m_Used = false;

    QUARK_PROPERTIES(QUARK_FIELD(m_Used))

    void OnTriggerEnter(CScriptEntity* pOther) override
    {
        if (!m_Used && pOther->HasTag("Player"))
        {
            m_Used = true;
            SaveGame::Save("checkpoint", SceneManager::GetActiveSceneName());
        }
    }
};
```

```cpp
void Die()
{
    if (!SaveGame::Load("checkpoint"))
    {
        SceneManager::ReloadScene();
    }
}
```

See [Saving the Game](saving.md) for save slots and values of your own.

## Best score

`PlayerPrefs` keeps single values on disk between runs. They do not depend on
saves of the game:

```cpp
void OnLevelEnd()
{
    if (m_Score > PlayerPrefs::GetInt("BestScore", 0))
    {
        PlayerPrefs::SetInt("BestScore", m_Score);
        PlayerPrefs::Save();
    }
}
```

For values that only need to survive a scene change, use
[`SceneManager`](scene.md) instead.

## Enemy that follows the player

The level has a Tilemap named `Walls`, and the player is on another layer than
the crates and trees:

```cpp
class CEnemyChase : public IScript
{
public:
    float m_Speed = 3.0f;
    float m_RepathInterval = 0.5f;

    QUARK_PROPERTIES(QUARK_FIELD(m_Speed), QUARK_FIELD(m_RepathInterval))

    void OnStart() override
    {
        m_pWalls = Scene::FindEntityByName("Walls");
        m_pPlayer = Scene::FindEntityByName("Player");
        m_Grid = Pathfinding::BuildGrid(m_pWalls);
        Pathfinding::BlockColliders(m_Grid, m_pWalls, LayerMask::GetMask({ "Default" }));
    }

    void OnUpdate(float deltaTime) override
    {
        m_RepathTime -= deltaTime;
        if (m_RepathTime <= 0.0f)
        {
            m_RepathTime = m_RepathInterval;
            m_vPath = Pathfinding::FindPath(m_Grid, m_pWalls, m_Entity->GetWorldPosition(),
                                            m_pPlayer->GetWorldPosition());
            m_NextPoint = 0;
        }
        if (m_NextPoint >= m_vPath.size())
        {
            return;
        }
        SScriptTransform transform = m_Entity->GetTransform();
        transform.position = Math::MoveTowards(transform.position, m_vPath[m_NextPoint], m_Speed * deltaTime);
        if (Math::Distance(transform.position, m_vPath[m_NextPoint]) < 0.01f)
        {
            ++m_NextPoint;
        }
    }

private:
    CScriptEntity* m_pWalls = nullptr;
    CScriptEntity* m_pPlayer = nullptr;
    CPathGrid m_Grid;
    std::vector<Vec3> m_vPath;
    size_t m_NextPoint = 0;
    float m_RepathTime = 0.0f;
};
```

See [Pathfinding](pathfinding.md) for the other options of the grid.

## Waves of enemies

```cpp
CCoroutine SpawnWaves()
{
    for (int wave = 1; wave <= 10; ++wave)
    {
        for (int i = 0; i < wave * 3; ++i)
        {
            const Vec2 offset = Random::InsideUnitCircle() * 10.0f;
            Scene::Instantiate(m_EnemyPrefab, m_Entity->GetWorldPosition() + Vec3{ offset.x, 0.0f, offset.y });
            co_await WaitForSeconds(0.3f);
        }
        co_await WaitUntil([]() { return Scene::FindEntitiesWithTag("Enemy").empty(); });
        co_await WaitForSeconds(3.0f);
    }
}
```

Start it in `OnStart()` with `StartCoroutine(SpawnWaves())`.
