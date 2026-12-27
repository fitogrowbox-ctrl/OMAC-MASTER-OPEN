# OMAC: deploy your own agent network / Разверните свою сеть агентов

**Architecture and onboarding guide — 2026-12-27.** This is a new public reference workflow based on OMAC research, not a copy of the founder's private infrastructure or a tested one-click deployment.

[English](#english) · [Русский](#русский) · [Templates / Шаблоны](templates/)

## English

### 1. Prepare your own workspace

- Create a **private** GitHub repository under your own account, e.g. `my-omac-network`.
- Create a restricted folder in your own Google Drive, e.g. `OMAC_MEMORY`. Avoid public links to real memory.
- Use an AI platform that supports separate agent contexts (for example separate chats with persistent instructions). Connect GitHub and Google Drive only through the platform's authorized tools if available; otherwise transfer the approved files manually. Read and write capabilities may differ. Test them with harmless synthetic files before using real data. No credentials in prompts or repositories.
- Copy the public templates below into your own workspace. No access to OMAC's private repositories, founder account or production systems is needed.

### 2. Establish independent roles

| Role | Responsibility |
|---|---|
| Founder (human) | Owns scope, access, decisions and approval |
| T01 / coordinator | Assigns unique tasks, keeps the registry, reviews evidence |
| T02 / engineer | Implements approved tasks and records results |
| T04 / independent QA | Checks exact artifacts; does not accept its own work |

For a pilot, three AI chats plus the human founder are enough. Optional T11 is the operational orchestrator; add other specialists only when genuinely needed. The labels do not imply shared state or automatic inter-chat communication.

### 3. Organize storage

Recommended layout (create it yourself in your private GitHub repository):

```text
AGENTS.md
registry/agents.md
registry/tasks.md
decisions/
receipts/
memory/T01/
memory/T02/
memory/T04/
```

GitHub is the versioned source of operational instructions, decisions, task states, manifests and artifact identifiers. Google Drive is for larger approved files and memory archives; mirror only what is needed and bind each external file to an exact ID, version or SHA-256 if available. A mutable path or shared link alone is not an immutable version.

Use the [agent instructions template](templates/AGENTS.md), [task receipt template](templates/TASK_RECEIPT.md) and [continuity snapshot template](templates/CONTINUITY_SNAPSHOT.md). Replace placeholders; give each chat only the permissions and instructions for its role. Chat agents do not necessarily read AGENTS.md automatically: load the approved contents into their instructions or context and confirm they can read their assigned source.

### 4. Connect the agents

1. Founder approves a small synthetic task.
2. Coordinator writes a task with unique ID, assignee, scope, source version and acceptance criteria.
3. Assignee reads that task and reports actual work, with exact artifact and test evidence.
4. QA reads the same pinned artifact and independently marks PASS, PARTIAL, REWORK, HOLD or UNKNOWN.
5. Coordinator records acceptance or next step. Avoid duplicate dispatch: check task ID and latest receipt first.

Transfer tasks manually or through an explicitly supported authorized channel. Distinguish dispatch, acknowledgment, execution, result and acceptance. A saved task is not proof another chat received it. Optional automation requires explicit setup and permission; no background execution is implied.

### 5. Agent reincarnation — continuity between generations

OMAC uses *reincarnation* as a term for **reconstructing a functional agent context** from approved external state, not reviving the same model instance or transferring hidden neural memory.

Before retiring a context, have it produce a [continuity snapshot](templates/CONTINUITY_SNAPSHOT.md): role and generation, approved instructions, goals, decisions, tasks, source identifiers, tool permissions, unresolved blockers, last independently accepted checkpoint. Keep it private; omit secrets and unnecessary personal data. Store the snapshot in Drive or private GitHub, then record its exact file ID/version or commit and fingerprint in the registry.

Open a new chat for the same role with the next generation label. Provide the exact snapshot and approved instructions. Reauthorize only necessary tools; access is not inherited automatically. Ask it to reconstruct state using the following prompt:

> You are the functional successor of the identified OMAC role. Read the approved snapshot and referenced source versions. Preserve confirmed decisions and open tasks; label missing evidence UNKNOWN. Verify your source identifiers and permissions, check duplicate task IDs, and report a reconstruction summary and first safe next action. Do not claim full memory recovery or execute external actions without authorization.

The founder or a separate QA agent checks the reconstructed state against the snapshot, including at least one decision, one open task, one exact source reference and one negative test (a missing or altered reference must be rejected or marked UNKNOWN). Confirm the old/new generation handoff only after acceptance. Avoid simultaneous assignment of the same task to both contexts. The old context is not automatically deleted, disabled or transferred.

### 6. First acceptance test

Use invented data only. Create task DEMO-001 to summarize a small fictional project note. Obtain an engineering receipt and separate QA. Save a snapshot, create a successor chat, and independently compare restored decisions and pending tasks. Require permission checks and a negative source test. Record observed results, not assumed results.

This guide describes a manual reference workflow; no end-to-end live GitHub/Drive network deployment or native model-memory restoration is certified by this public snapshot. The research libraries can be explored via [Getting started](GETTING_STARTED.md). No general software license has yet been selected; see [README](README.md).

---

## Русский

### 1. Подготовьте собственную инфраструктуру

- Создайте **приватный** репозиторий GitHub в своём аккаунте, например `my-omac-network`.
- Создайте закрытую папку Google Drive, например `OMAC_MEMORY`. Не открывайте реальные снимки памяти всему интернету.
- Выберите ИИ-платформу, где можно работать в отдельных чатах или агентных контекстах. Подключите GitHub и Google Drive штатными авторизованными инструментами, если они доступны. Если инструменты не поддерживаются — передавайте разрешённые файлы вручную. Отдельно проверяйте чтение и запись на безобидных тестовых файлах. Токены и пароли не помещайте в промпты или репозиторий.
- Возьмите открытые шаблоны OMAC из этого руководства. Доступ к аккаунтам основателя и закрытым репозиториям проекта не нужен.

### 2. Создайте сеть агентов

| Роль | Ответственность |
|---|---|
| Основатель (человек) | Цели, права, решения, приёмка |
| T01 — координатор | Уникальные задания, реестр, проверка доказательств |
| T02 — инженер | Исполнение утверждённых задач и отчёт с артефактами |
| T04 — независимый QA | Проверка точных результатов; не принимает свою работу |

Для начала достаточно трёх ИИ-чатов и человека-основателя. Затем при необходимости добавьте T11 — операционного оркестратора и других специалистов. Названия не создают общий контекст и автоматическую связь сами по себе.

### 3. Организуйте общую память

В своём приватном GitHub-репозитории создайте структуру:

```text
AGENTS.md
registry/agents.md
registry/tasks.md
decisions/
receipts/
memory/T01/
memory/T02/
memory/T04/
```

**GitHub:** версии инструкций, решения, состояние задач, манифесты и идентификаторы доказательств.

**Google Drive:** объёмные материалы, документы, разрешённые архивы и снимки памяти. Закрепляйте точный ID, версию или SHA-256 файла, когда возможно. Одна изменяемая ссылка не доказывает неизменность файла.

Скопируйте [шаблон AGENTS.md](templates/AGENTS.md), [квитанцию задания](templates/TASK_RECEIPT.md) и [шаблон снимка памяти](templates/CONTINUITY_SNAPSHOT.md). Заполните значения и настройте отдельные инструкции каждого агента. Не все чаты автоматически читают AGENTS.md: при необходимости передайте утверждённые инструкции в контекст и проверьте доступ к источникам.

### 4. Запустите взаимодействие

1. Основатель утверждает небольшую тестовую задачу.
2. T01 сохраняет задание: уникальный ID, исполнитель, ограничения, точная версия источника и критерии приёмки.
3. T02 получает задание и возвращает результат, точную ссылку, тесты и ограничения.
4. T04 независимо проверяет тот же артефакт: PASS, PARTIAL, REWORK, HOLD или UNKNOWN.
5. T01 фиксирует приёмку и следующий шаг. Перед повторной выдачей всегда проверяет ID задания и последнюю квитанцию.

Маршрут может быть ручным или штатным автоматизированным при отдельной настройке и полномочиях. Создание задания не доказывает его доставку; доставка не доказывает исполнение. Без соответствующего инструмента никакой фоновой работы или автоматического обмена не возникает.

### 5. Реинкарнация ИИ-агента

В OMAC реинкарнация — **восстановление функциональной преемственности агента из внешнего состояния**, а не оживление того же экземпляра модели или перенос скрытой нейронной памяти.

Перед исчерпанием контекста сохраните [снимок преемственности](templates/CONTINUITY_SNAPSHOT.md):
- идентификатор роли, текущее и следующее поколение;
- точные инструкции и утверждённые решения;
- цели, активные задачи, блокеры и последнее принятое состояние;
- версии источников, доказательства и допустимые полномочия.

Поместите снимок в закрытый Drive или GitHub и запишите точный ID/версию либо коммит в реестр. Не переносите секреты и лишние персональные сведения.

Создайте новый чат той же роли, например T01 G2 вместо T01 G1. Передайте точный снимок и утверждённые инструкции. При необходимости заново разрешите доступ к инструментам: права не наследуются автоматически.

**Промпт восстановления:**

> Ты функциональный преемник указанной роли OMAC. Прочитай утверждённый снимок и закреплённые версии источников. Восстанови подтверждённые решения, открытые задачи и ограничения. Отсутствующие доказательства обозначь UNKNOWN. Проверь идентификаторы, доступы и дубли задач. Верни отчёт о восстановленном состоянии и ближайшем безопасном шаге. Не заявляй полное восстановление памяти и не выполняй внешних действий без разрешения.

Основатель или независимый QA сверяет восстановленное состояние: минимум одно решение, одну открытую задачу, одну точную ссылку на источник и отрицательный тест (отсутствующий или подменённый источник должен отклоняться или отмечаться UNKNOWN). Только после проверки регистрируйте новое поколение как преемника. Не назначайте одну задачу одновременно старому и новому контексту. Старый чат автоматически не удаляется и не отключается.

### 6. Первый тест собственной сети

Используйте вымышленные данные. Создайте DEMO-001: кратко обработать заметку о вымышленном проекте. Получите результат инженера и отдельную QA. Сохраните снимок, откройте новый чат и проверьте восстановление решений и незавершённых задач. Зафиксируйте фактические результаты, ошибки и ограничения.

Это руководство по ручному воспроизводимому сценарию. Полное автоматическое развёртывание GitHub/Drive, нативный перенос памяти модели и сквозной тест новой сети данной публикацией не сертифицированы. Исследовательские библиотеки доступны по [инструкции запуска](GETTING_STARTED.md). Общая лицензия пока не выбрана; см. [README](README.md).
