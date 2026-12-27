// L1/V1 immutable semantic baseline. Source SHA d4eecf0badd472a0b2d40e7846bc4a411f428be8
// Auto-extracted from the original 192-entry approved source. Append-only extensions allowed.
// Source pin / publisher review is still required; this file is not a signature.
export const L1_V1_BASELINE=Object.freeze({
 "source_blob_sha": "d4eecf0badd472a0b2d40e7846bc4a411f428be8",
 "category_names": {
  "A": "agent_roles",
  "M": "memory",
  "S": "sources",
  "T": "tasks",
  "E": "evidence",
  "G": "governance",
  "D": "time",
  "C": "computing",
  "N": "nodes",
  "R": "research",
  "P": "protocol",
  "O": "outcomes"
 },
 "terms": [
  {
   "id": "L1/A/001",
   "slug": "agent",
   "ru": "агент",
   "en": "agent",
   "definition_en": "A software working participant with a declared execution context, not a human identity."
  },
  {
   "id": "L1/A/002",
   "slug": "successor",
   "ru": "преемник",
   "en": "successor",
   "definition_en": "A later working context that attempts source-based recovery of prior project work."
  },
  {
   "id": "L1/A/003",
   "slug": "founder",
   "ru": "основатель",
   "en": "founder",
   "definition_en": "The human project authority that defines OMAC goals and approvals."
  },
  {
   "id": "L1/A/004",
   "slug": "team",
   "ru": "команда",
   "en": "team",
   "definition_en": "A named group of project responsibilities; not proof of a running process."
  },
  {
   "id": "L1/A/005",
   "slug": "role",
   "ru": "роль",
   "en": "role",
   "definition_en": "A defined responsibility scope for a working participant."
  },
  {
   "id": "L1/A/006",
   "slug": "executor",
   "ru": "исполнитель",
   "en": "executor",
   "definition_en": "The context or device that actually performs an observed action."
  },
  {
   "id": "L1/A/007",
   "slug": "reviewer",
   "ru": "рецензент",
   "en": "reviewer",
   "definition_en": "A participant that examines work without necessarily reproducing it."
  },
  {
   "id": "L1/A/008",
   "slug": "auditor",
   "ru": "аудитор",
   "en": "auditor",
   "definition_en": "An evaluator that independently assesses evidence against stated controls."
  },
  {
   "id": "L1/A/009",
   "slug": "observer",
   "ru": "наблюдатель",
   "en": "observer",
   "definition_en": "A context that records events without changing the observed system."
  },
  {
   "id": "L1/A/010",
   "slug": "owner",
   "ru": "ответственный",
   "en": "owner",
   "definition_en": "The explicitly assigned accountable party for a task or artifact."
  },
  {
   "id": "L1/A/011",
   "slug": "collaborator",
   "ru": "соавтор",
   "en": "collaborator",
   "definition_en": "A participant contributing material to a shared task."
  },
  {
   "id": "L1/A/012",
   "slug": "delegate",
   "ru": "делегат",
   "en": "delegate",
   "definition_en": "A participant assigned a limited action by an authorized authority."
  },
  {
   "id": "L1/A/013",
   "slug": "context",
   "ru": "контекст",
   "en": "context",
   "definition_en": "The information available within one bounded working interaction."
  },
  {
   "id": "L1/A/014",
   "slug": "session",
   "ru": "сеанс",
   "en": "session",
   "definition_en": "A bounded series of interactions sharing a declared state version."
  },
  {
   "id": "L1/A/015",
   "slug": "instance",
   "ru": "экземпляр",
   "en": "instance",
   "definition_en": "One specific runtime or context, distinct from its named role."
  },
  {
   "id": "L1/A/016",
   "slug": "capability",
   "ru": "возможность",
   "en": "capability",
   "definition_en": "An actually available tool or operation, not an assumed privilege."
  },
  {
   "id": "L1/M/001",
   "slug": "working-memory",
   "ru": "рабочая память",
   "en": "working memory",
   "definition_en": "The small active set needed for the current task."
  },
  {
   "id": "L1/M/002",
   "slug": "permanent-memory",
   "ru": "долговременная память",
   "en": "permanent memory",
   "definition_en": "Durable permitted source records retained outside a working context."
  },
  {
   "id": "L1/M/003",
   "slug": "archive",
   "ru": "архив",
   "en": "archive",
   "definition_en": "An ordered historical collection preserved with provenance and access limits."
  },
  {
   "id": "L1/M/004",
   "slug": "capsule",
   "ru": "капсула",
   "en": "capsule",
   "definition_en": "A portable structured selection of previously sourced information."
  },
  {
   "id": "L1/M/005",
   "slug": "snapshot",
   "ru": "снимок",
   "en": "snapshot",
   "definition_en": "A record of a source state at an identified version or time."
  },
  {
   "id": "L1/M/006",
   "slug": "hot-set",
   "ru": "горячий набор",
   "en": "hot set",
   "definition_en": "Currently selected source references or state required for immediate work."
  },
  {
   "id": "L1/M/007",
   "slug": "cold-store",
   "ru": "холодное хранилище",
   "en": "cold store",
   "definition_en": "External durable storage fetched only when relevant and permitted."
  },
  {
   "id": "L1/M/008",
   "slug": "index",
   "ru": "индекс",
   "en": "index",
   "definition_en": "A mapping of identifiers to source metadata and relationships."
  },
  {
   "id": "L1/M/009",
   "slug": "codebook",
   "ru": "словарь кодов",
   "en": "codebook",
   "definition_en": "A versioned mapping between short symbols and defined referents."
  },
  {
   "id": "L1/M/010",
   "slug": "pointer",
   "ru": "указатель",
   "en": "pointer",
   "definition_en": "A reference to a source, never a substitute for source contents."
  },
  {
   "id": "L1/M/011",
   "slug": "retrieval",
   "ru": "извлечение",
   "en": "retrieval",
   "definition_en": "The act of locating and reading relevant authorized source information."
  },
  {
   "id": "L1/M/012",
   "slug": "reconstruction",
   "ru": "восстановление",
   "en": "reconstruction",
   "definition_en": "Rebuilding task knowledge from independently accessible saved sources."
  },
  {
   "id": "L1/M/013",
   "slug": "continuity",
   "ru": "преемственность",
   "en": "continuity",
   "definition_en": "Traceable functional carryover of knowledge and work between contexts."
  },
  {
   "id": "L1/M/014",
   "slug": "compaction",
   "ru": "сжатие контекста",
   "en": "compaction",
   "definition_en": "Replacing repeated active details with reversible or sourced compact representations."
  },
  {
   "id": "L1/M/015",
   "slug": "retention",
   "ru": "сохранность",
   "en": "retention",
   "definition_en": "The extent and duration for which a record remains accessible."
  },
  {
   "id": "L1/M/016",
   "slug": "history",
   "ru": "история",
   "en": "history",
   "definition_en": "An ordered collection of past decisions or observations with their original context."
  },
  {
   "id": "L1/S/001",
   "slug": "source",
   "ru": "источник",
   "en": "source",
   "definition_en": "The primary document or data object grounding a factual assertion."
  },
  {
   "id": "L1/S/002",
   "slug": "original",
   "ru": "оригинал",
   "en": "original",
   "definition_en": "The unaltered authoritative historical source at its recorded version."
  },
  {
   "id": "L1/S/003",
   "slug": "canonical-id",
   "ru": "канонический ID",
   "en": "canonical ID",
   "definition_en": "An immutable identity key assigned to exactly one conceptual source entry."
  },
  {
   "id": "L1/S/004",
   "slug": "alias",
   "ru": "псевдоним",
   "en": "alias",
   "definition_en": "A human or machine shorthand that resolves to one canonical identity."
  },
  {
   "id": "L1/S/005",
   "slug": "revision",
   "ru": "редакция",
   "en": "revision",
   "definition_en": "A specific content version of a document or mapping."
  },
  {
   "id": "L1/S/006",
   "slug": "blob",
   "ru": "объект Git",
   "en": "Git blob",
   "definition_en": "A content-addressed Git file object with an exact byte fingerprint."
  },
  {
   "id": "L1/S/007",
   "slug": "commit",
   "ru": "коммит",
   "en": "commit",
   "definition_en": "A Git revision identifying a repository tree and its parent lineage."
  },
  {
   "id": "L1/S/008",
   "slug": "issue",
   "ru": "задача GitHub",
   "en": "GitHub issue",
   "definition_en": "A tracked discussion or work item, distinct from completed execution."
  },
  {
   "id": "L1/S/009",
   "slug": "document",
   "ru": "документ",
   "en": "document",
   "definition_en": "An organized content source with an identifiable location or version."
  },
  {
   "id": "L1/S/010",
   "slug": "evidence-uri",
   "ru": "ссылка доказательства",
   "en": "evidence URI",
   "definition_en": "A locator for inspectable evidence supporting a claim."
  },
  {
   "id": "L1/S/011",
   "slug": "provenance",
   "ru": "происхождение",
   "en": "provenance",
   "definition_en": "Metadata explaining where information came from and how it changed."
  },
  {
   "id": "L1/S/012",
   "slug": "citation",
   "ru": "цитата источника",
   "en": "citation",
   "definition_en": "A human-readable pointer tying an assertion to supporting material."
  },
  {
   "id": "L1/S/013",
   "slug": "checksum",
   "ru": "контрольная сумма",
   "en": "checksum",
   "definition_en": "A deterministic content digest that detects changed bytes, not source authority."
  },
  {
   "id": "L1/S/014",
   "slug": "source-chain",
   "ru": "цепочка источников",
   "en": "source chain",
   "definition_en": "A linked sequence of cited records needed to reconstruct a conclusion."
  },
  {
   "id": "L1/S/015",
   "slug": "source-missing",
   "ru": "источник недоступен",
   "en": "source missing",
   "definition_en": "A state where required source content cannot be retrieved or verified."
  },
  {
   "id": "L1/S/016",
   "slug": "source-fetch",
   "ru": "загрузка источника",
   "en": "source fetch",
   "definition_en": "A permitted retrieval of source content from an external location."
  },
  {
   "id": "L1/T/001",
   "slug": "task",
   "ru": "задание",
   "en": "task",
   "definition_en": "A scoped action with an expected observable result."
  },
  {
   "id": "L1/T/002",
   "slug": "queue",
   "ru": "очередь",
   "en": "queue",
   "definition_en": "An ordered set of pending work items."
  },
  {
   "id": "L1/T/003",
   "slug": "dispatch",
   "ru": "направление задания",
   "en": "dispatch",
   "definition_en": "A published request to an executor, not evidence the task ran."
  },
  {
   "id": "L1/T/004",
   "slug": "intake",
   "ru": "приём задания",
   "en": "intake",
   "definition_en": "Acknowledged receipt and evaluation of a work request."
  },
  {
   "id": "L1/T/005",
   "slug": "assignment",
   "ru": "назначение",
   "en": "assignment",
   "definition_en": "Binding of a task to a responsible participant or role."
  },
  {
   "id": "L1/T/006",
   "slug": "run",
   "ru": "запуск",
   "en": "run",
   "definition_en": "An actual execution attempt with a detectable start and result."
  },
  {
   "id": "L1/T/007",
   "slug": "checkpoint",
   "ru": "контрольная точка",
   "en": "checkpoint",
   "definition_en": "A durable verified progress state usable to resume a task."
  },
  {
   "id": "L1/T/008",
   "slug": "completion",
   "ru": "завершение",
   "en": "completion",
   "definition_en": "A task outcome satisfying its explicit acceptance criteria."
  },
  {
   "id": "L1/T/009",
   "slug": "retry",
   "ru": "повтор",
   "en": "retry",
   "definition_en": "A controlled new attempt following an earlier failure or incomplete run."
  },
  {
   "id": "L1/T/010",
   "slug": "abort",
   "ru": "прерывание",
   "en": "abort",
   "definition_en": "Termination of a run before its intended completion."
  },
  {
   "id": "L1/T/011",
   "slug": "dependency",
   "ru": "зависимость",
   "en": "dependency",
   "definition_en": "An unmet prerequisite that can affect a task outcome."
  },
  {
   "id": "L1/T/012",
   "slug": "blocker",
   "ru": "блокер",
   "en": "blocker",
   "definition_en": "A condition preventing valid continuation of a task."
  },
  {
   "id": "L1/T/013",
   "slug": "priority",
   "ru": "приоритет",
   "en": "priority",
   "definition_en": "A declared relative urgency of a work item."
  },
  {
   "id": "L1/T/014",
   "slug": "due-date",
   "ru": "срок",
   "en": "due date",
   "definition_en": "A specified calendar deadline for an action or result."
  },
  {
   "id": "L1/T/015",
   "slug": "next-action",
   "ru": "следующее действие",
   "en": "next action",
   "definition_en": "The next permitted concrete step needed for progress."
  },
  {
   "id": "L1/T/016",
   "slug": "no-action",
   "ru": "нет действий",
   "en": "no action",
   "definition_en": "An explicit decision not to perform work when no meaningful task exists."
  },
  {
   "id": "L1/E/001",
   "slug": "claim",
   "ru": "утверждение",
   "en": "claim",
   "definition_en": "A proposition requiring traceable support or uncertainty qualification."
  },
  {
   "id": "L1/E/002",
   "slug": "hypothesis",
   "ru": "гипотеза",
   "en": "hypothesis",
   "definition_en": "A testable proposed explanation not yet established as fact."
  },
  {
   "id": "L1/E/003",
   "slug": "observation",
   "ru": "наблюдение",
   "en": "observation",
   "definition_en": "A directly recorded event or value with a known observation method."
  },
  {
   "id": "L1/E/004",
   "slug": "measurement",
   "ru": "измерение",
   "en": "measurement",
   "definition_en": "A quantified observation using a stated method and units."
  },
  {
   "id": "L1/E/005",
   "slug": "experiment",
   "ru": "эксперимент",
   "en": "experiment",
   "definition_en": "A controlled procedure intended to evaluate a stated question."
  },
  {
   "id": "L1/E/006",
   "slug": "result",
   "ru": "результат",
   "en": "result",
   "definition_en": "The observed output of an execution or experiment."
  },
  {
   "id": "L1/E/007",
   "slug": "proof",
   "ru": "доказательство",
   "en": "proof",
   "definition_en": "Evidence sufficient for a stated claim under an explicit acceptance standard."
  },
  {
   "id": "L1/E/008",
   "slug": "reproduction",
   "ru": "воспроизведение",
   "en": "reproduction",
   "definition_en": "An independent repetition of a procedure using declared inputs and methods."
  },
  {
   "id": "L1/E/009",
   "slug": "verification",
   "ru": "проверка факта",
   "en": "verification",
   "definition_en": "Checking that claimed source or output matches inspectable evidence."
  },
  {
   "id": "L1/E/010",
   "slug": "validation",
   "ru": "проверка пригодности",
   "en": "validation",
   "definition_en": "Assessing whether a system satisfies intended requirements, not only its format."
  },
  {
   "id": "L1/E/011",
   "slug": "acceptance",
   "ru": "приёмка",
   "en": "acceptance",
   "definition_en": "Formal approval after specified quality and evidence gates are met."
  },
  {
   "id": "L1/E/012",
   "slug": "audit",
   "ru": "аудит",
   "en": "audit",
   "definition_en": "Systematic examination of provenance, behavior and compliance."
  },
  {
   "id": "L1/E/013",
   "slug": "contradiction",
   "ru": "противоречие",
   "en": "contradiction",
   "definition_en": "Two incompatible claims for the same specified scope and time."
  },
  {
   "id": "L1/E/014",
   "slug": "uncertainty",
   "ru": "неопределённость",
   "en": "uncertainty",
   "definition_en": "A declared lack of sufficient information or precision."
  },
  {
   "id": "L1/E/015",
   "slug": "missing-evidence",
   "ru": "нет доказательств",
   "en": "missing evidence",
   "definition_en": "Required support for a proposed conclusion is unavailable."
  },
  {
   "id": "L1/E/016",
   "slug": "evidence-tier",
   "ru": "уровень доказательности",
   "en": "evidence tier",
   "definition_en": "A controlled classification of how thoroughly a claim is supported."
  },
  {
   "id": "L1/G/001",
   "slug": "authorization",
   "ru": "уполномочивание",
   "en": "authorization",
   "definition_en": "An explicit grant of authority to perform a defined action."
  },
  {
   "id": "L1/G/002",
   "slug": "permission",
   "ru": "разрешение",
   "en": "permission",
   "definition_en": "A specific allowed access or operation under stated conditions."
  },
  {
   "id": "L1/G/003",
   "slug": "consent",
   "ru": "согласие",
   "en": "consent",
   "definition_en": "A directly given and scope-limited voluntary permission by the relevant person."
  },
  {
   "id": "L1/G/004",
   "slug": "scope",
   "ru": "область действия",
   "en": "scope",
   "definition_en": "The bounded range of data, participants and actions to which a rule applies."
  },
  {
   "id": "L1/G/005",
   "slug": "restriction",
   "ru": "ограничение",
   "en": "restriction",
   "definition_en": "A constraint that narrows otherwise possible actions."
  },
  {
   "id": "L1/G/006",
   "slug": "hold",
   "ru": "приостановка",
   "en": "hold",
   "definition_en": "An explicit pause pending a later valid decision."
  },
  {
   "id": "L1/G/007",
   "slug": "policy",
   "ru": "политика",
   "en": "policy",
   "definition_en": "A durable governing rule with an identified authority and version."
  },
  {
   "id": "L1/G/008",
   "slug": "directive",
   "ru": "распоряжение",
   "en": "directive",
   "definition_en": "An instruction from an identified legitimate authority."
  },
  {
   "id": "L1/G/009",
   "slug": "approval",
   "ru": "одобрение",
   "en": "approval",
   "definition_en": "An authorized acceptance of a specified proposal or result."
  },
  {
   "id": "L1/G/010",
   "slug": "revocation",
   "ru": "отзыв разрешения",
   "en": "revocation",
   "definition_en": "Withdrawal of a previously granted permission."
  },
  {
   "id": "L1/G/011",
   "slug": "escalation",
   "ru": "эскалация",
   "en": "escalation",
   "definition_en": "Referral of a blocked or risky decision to higher authority."
  },
  {
   "id": "L1/G/012",
   "slug": "exception",
   "ru": "исключение",
   "en": "exception",
   "definition_en": "A documented scope-limited deviation from a general rule."
  },
  {
   "id": "L1/G/013",
   "slug": "confidentiality",
   "ru": "конфиденциальность",
   "en": "confidentiality",
   "definition_en": "Protection against disclosure outside the authorized audience."
  },
  {
   "id": "L1/G/014",
   "slug": "privacy",
   "ru": "приватность",
   "en": "privacy",
   "definition_en": "Control over access and use of personal or restricted information."
  },
  {
   "id": "L1/G/015",
   "slug": "isolation",
   "ru": "изоляция",
   "en": "isolation",
   "definition_en": "Separation of independently owned memories or execution scopes."
  },
  {
   "id": "L1/G/016",
   "slug": "least-privilege",
   "ru": "минимум полномочий",
   "en": "least privilege",
   "definition_en": "Granting only the accesses needed for a particular valid task."
  },
  {
   "id": "L1/D/001",
   "slug": "event-time",
   "ru": "время события",
   "en": "event time",
   "definition_en": "When an event actually happened in the source's declared timezone."
  },
  {
   "id": "L1/D/002",
   "slug": "observed-time",
   "ru": "время обнаружения",
   "en": "observed time",
   "definition_en": "When a system recorded or learned about an event."
  },
  {
   "id": "L1/D/003",
   "slug": "effective-time",
   "ru": "время вступления",
   "en": "effective time",
   "definition_en": "When a decision or rule becomes applicable."
  },
  {
   "id": "L1/D/004",
   "slug": "as-of",
   "ru": "по состоянию на",
   "en": "as of",
   "definition_en": "A historical cutoff for evaluating available information."
  },
  {
   "id": "L1/D/005",
   "slug": "timezone",
   "ru": "часовой пояс",
   "en": "timezone",
   "definition_en": "A declared temporal offset or region used to interpret times."
  },
  {
   "id": "L1/D/006",
   "slug": "ordering",
   "ru": "порядок",
   "en": "ordering",
   "definition_en": "The defined ordering relationship between recorded events."
  },
  {
   "id": "L1/D/007",
   "slug": "sequence",
   "ru": "последовательность",
   "en": "sequence",
   "definition_en": "A numbered progression of related events or tasks."
  },
  {
   "id": "L1/D/008",
   "slug": "generation",
   "ru": "поколение",
   "en": "generation",
   "definition_en": "A version of a successor workflow, not evidence of personal identity."
  },
  {
   "id": "L1/D/009",
   "slug": "predecessor",
   "ru": "предшественник",
   "en": "predecessor",
   "definition_en": "A source context that precedes a later one in a documented lineage."
  },
  {
   "id": "L1/D/010",
   "slug": "successor-link",
   "ru": "связь преемника",
   "en": "successor link",
   "definition_en": "An explicit reference joining two contexts or generations."
  },
  {
   "id": "L1/D/011",
   "slug": "interval",
   "ru": "интервал",
   "en": "interval",
   "definition_en": "The elapsed span between declared start and end times."
  },
  {
   "id": "L1/D/012",
   "slug": "expiry",
   "ru": "истечение срока",
   "en": "expiry",
   "definition_en": "A known point beyond which a validity condition no longer applies."
  },
  {
   "id": "L1/D/013",
   "slug": "freshness",
   "ru": "актуальность",
   "en": "freshness",
   "definition_en": "How recently a source was checked relative to the current claim."
  },
  {
   "id": "L1/D/014",
   "slug": "stale",
   "ru": "устарело",
   "en": "stale",
   "definition_en": "A state where a record may no longer reflect the latest source."
  },
  {
   "id": "L1/D/015",
   "slug": "superseded",
   "ru": "заменено",
   "en": "superseded",
   "definition_en": "A former statement replaced prospectively without deleting its history."
  },
  {
   "id": "L1/D/016",
   "slug": "temporal-conflict",
   "ru": "временной конфликт",
   "en": "temporal conflict",
   "definition_en": "Incompatible events or timestamps that require source-level resolution."
  },
  {
   "id": "L1/C/001",
   "slug": "input",
   "ru": "входные данные",
   "en": "input",
   "definition_en": "Data supplied to a defined computational procedure."
  },
  {
   "id": "L1/C/002",
   "slug": "output",
   "ru": "выходные данные",
   "en": "output",
   "definition_en": "Data emitted by an actual computational procedure."
  },
  {
   "id": "L1/C/003",
   "slug": "parameter",
   "ru": "параметр",
   "en": "parameter",
   "definition_en": "A declared value controlling a computational procedure."
  },
  {
   "id": "L1/C/004",
   "slug": "fixture",
   "ru": "тестовый пример",
   "en": "fixture",
   "definition_en": "A stable input/output reference used in a reproducible test."
  },
  {
   "id": "L1/C/005",
   "slug": "baseline",
   "ru": "базовый вариант",
   "en": "baseline",
   "definition_en": "A reference method or result used for comparison."
  },
  {
   "id": "L1/C/006",
   "slug": "delta",
   "ru": "изменение",
   "en": "delta",
   "definition_en": "A structured difference between two defined states."
  },
  {
   "id": "L1/C/007",
   "slug": "compression",
   "ru": "сжатие",
   "en": "compression",
   "definition_en": "A representation with fewer encoded units under an explicit cost model."
  },
  {
   "id": "L1/C/008",
   "slug": "serialization",
   "ru": "сериализация",
   "en": "serialization",
   "definition_en": "Encoding structured state as a stable transferable byte or text representation."
  },
  {
   "id": "L1/C/009",
   "slug": "token",
   "ru": "токен модели",
   "en": "model token",
   "definition_en": "A tokenizer-defined unit of text consumption, not a Unicode character."
  },
  {
   "id": "L1/C/010",
   "slug": "byte",
   "ru": "байт",
   "en": "byte",
   "definition_en": "An eight-bit unit used to measure encoded data size."
  },
  {
   "id": "L1/C/011",
   "slug": "latency",
   "ru": "задержка",
   "en": "latency",
   "definition_en": "Time between a submitted operation and a defined response."
  },
  {
   "id": "L1/C/012",
   "slug": "throughput",
   "ru": "пропускная способность",
   "en": "throughput",
   "definition_en": "Completed units of useful work per defined interval."
  },
  {
   "id": "L1/C/013",
   "slug": "cache",
   "ru": "кеш",
   "en": "cache",
   "definition_en": "Locally retained verified data that can avoid repeat source retrieval."
  },
  {
   "id": "L1/C/014",
   "slug": "capacity",
   "ru": "ёмкость",
   "en": "capacity",
   "definition_en": "A stated limit on size, context or workload for a system."
  },
  {
   "id": "L1/C/015",
   "slug": "benchmark",
   "ru": "сравнительный тест",
   "en": "benchmark",
   "definition_en": "A reproducible comparison under declared measurement conditions."
  },
  {
   "id": "L1/C/016",
   "slug": "regression",
   "ru": "регрессия",
   "en": "regression",
   "definition_en": "A deterioration in function or performance relative to a baseline."
  },
  {
   "id": "L1/N/001",
   "slug": "node",
   "ru": "узел",
   "en": "node",
   "definition_en": "A particular physical or virtual worker identified by a persistent node ID."
  },
  {
   "id": "L1/N/002",
   "slug": "bridge",
   "ru": "мост",
   "en": "bridge",
   "definition_en": "The integration software connecting a worker to a task queue."
  },
  {
   "id": "L1/N/003",
   "slug": "watcher",
   "ru": "наблюдатель очереди",
   "en": "watcher",
   "definition_en": "A process that periodically checks for eligible work."
  },
  {
   "id": "L1/N/004",
   "slug": "worker",
   "ru": "вычислитель",
   "en": "worker",
   "definition_en": "A running process that actually executes an accepted task."
  },
  {
   "id": "L1/N/005",
   "slug": "device",
   "ru": "устройство",
   "en": "device",
   "definition_en": "A hardware endpoint that can host an execution process."
  },
  {
   "id": "L1/N/006",
   "slug": "runtime",
   "ru": "среда исполнения",
   "en": "runtime",
   "definition_en": "The software environment in which a program executes."
  },
  {
   "id": "L1/N/007",
   "slug": "heartbeat",
   "ru": "сигнал работы",
   "en": "heartbeat",
   "definition_en": "A recurring liveness signal, not proof of substantive task completion."
  },
  {
   "id": "L1/N/008",
   "slug": "poll",
   "ru": "опрос очереди",
   "en": "poll",
   "definition_en": "A request checking whether new work is available."
  },
  {
   "id": "L1/N/009",
   "slug": "ledger",
   "ru": "журнал квитанций",
   "en": "ledger",
   "definition_en": "An ordered record of claimed work receipts requiring provenance checks."
  },
  {
   "id": "L1/N/010",
   "slug": "receipt",
   "ru": "квитанция",
   "en": "receipt",
   "definition_en": "An execution claim tied to an event or work item; not independent QA by itself."
  },
  {
   "id": "L1/N/011",
   "slug": "artifact",
   "ru": "артефакт",
   "en": "artifact",
   "definition_en": "A material output such as code, data, report or test log."
  },
  {
   "id": "L1/N/012",
   "slug": "environment",
   "ru": "окружение",
   "en": "environment",
   "definition_en": "Declared dependencies, configuration and available tools of an executor."
  },
  {
   "id": "L1/N/013",
   "slug": "deployment",
   "ru": "развёртывание",
   "en": "deployment",
   "definition_en": "A verified installation or launch into a specified runtime environment."
  },
  {
   "id": "L1/N/014",
   "slug": "installation",
   "ru": "установка",
   "en": "installation",
   "definition_en": "Placement of software at a destination with an inspectable outcome."
  },
  {
   "id": "L1/N/015",
   "slug": "connection",
   "ru": "соединение",
   "en": "connection",
   "definition_en": "A communication link between authorized endpoints."
  },
  {
   "id": "L1/N/016",
   "slug": "offline",
   "ru": "автономный режим",
   "en": "offline",
   "definition_en": "Operation without network access or remote source lookup."
  },
  {
   "id": "L1/R/001",
   "slug": "research",
   "ru": "исследование",
   "en": "research",
   "definition_en": "A source-led activity aimed at producing new tested understanding."
  },
  {
   "id": "L1/R/002",
   "slug": "research-question",
   "ru": "исследовательский вопрос",
   "en": "research question",
   "definition_en": "A specific uncertain proposition targeted by a study."
  },
  {
   "id": "L1/R/003",
   "slug": "method",
   "ru": "метод",
   "en": "method",
   "definition_en": "A stated procedure by which a study generates evidence."
  },
  {
   "id": "L1/R/004",
   "slug": "analysis",
   "ru": "анализ",
   "en": "analysis",
   "definition_en": "Reasoned evaluation of data or claims using declared assumptions."
  },
  {
   "id": "L1/R/005",
   "slug": "bhpa",
   "ru": "BHPA",
   "en": "BHPA",
   "definition_en": "The named OMAC black-hole physics research track, not an established discovery."
  },
  {
   "id": "L1/R/006",
   "slug": "black-hole",
   "ru": "чёрная дыра",
   "en": "black hole",
   "definition_en": "The astrophysical gravitational object considered by OMAC physics studies."
  },
  {
   "id": "L1/R/007",
   "slug": "scalar-field",
   "ru": "скалярное поле",
   "en": "scalar field",
   "definition_en": "A mathematical field with one scalar value at each location."
  },
  {
   "id": "L1/R/008",
   "slug": "horizon",
   "ru": "горизонт событий",
   "en": "event horizon",
   "definition_en": "A spacetime boundary beyond which outgoing causal paths cannot escape."
  },
  {
   "id": "L1/R/009",
   "slug": "model",
   "ru": "модель",
   "en": "model",
   "definition_en": "An abstract representation used to predict or explain observations."
  },
  {
   "id": "L1/R/010",
   "slug": "simulation",
   "ru": "симуляция",
   "en": "simulation",
   "definition_en": "A computed evolution of a specified model under chosen conditions."
  },
  {
   "id": "L1/R/011",
   "slug": "equation",
   "ru": "уравнение",
   "en": "equation",
   "definition_en": "A mathematical relation used to express model constraints or predictions."
  },
  {
   "id": "L1/R/012",
   "slug": "numerical-solver",
   "ru": "численный решатель",
   "en": "numerical solver",
   "definition_en": "A computational algorithm approximating an equation's solution."
  },
  {
   "id": "L1/R/013",
   "slug": "error-bound",
   "ru": "оценка погрешности",
   "en": "error bound",
   "definition_en": "A justified limit on possible approximation or measurement error."
  },
  {
   "id": "L1/R/014",
   "slug": "alternative",
   "ru": "альтернативное объяснение",
   "en": "alternative explanation",
   "definition_en": "A competing interpretation that can be checked against the same evidence."
  },
  {
   "id": "L1/R/015",
   "slug": "novelty",
   "ru": "новизна",
   "en": "novelty",
   "definition_en": "A contribution not already established by comparable prior work."
  },
  {
   "id": "L1/R/016",
   "slug": "publication",
   "ru": "публикация",
   "en": "publication",
   "definition_en": "A shared scholarly or public artifact describing methods and results."
  },
  {
   "id": "L1/P/001",
   "slug": "schema",
   "ru": "схема",
   "en": "schema",
   "definition_en": "A versioned specification of permitted fields and data types."
  },
  {
   "id": "L1/P/002",
   "slug": "grammar",
   "ru": "грамматика",
   "en": "grammar",
   "definition_en": "Rules defining valid sequences and relationships between language symbols."
  },
  {
   "id": "L1/P/003",
   "slug": "opcode",
   "ru": "код действия",
   "en": "opcode",
   "definition_en": "A named informational operation in a message protocol."
  },
  {
   "id": "L1/P/004",
   "slug": "symbol",
   "ru": "символ",
   "en": "symbol",
   "definition_en": "An atomic token with a declared identity in the language."
  },
  {
   "id": "L1/P/005",
   "slug": "term",
   "ru": "термин",
   "en": "term",
   "definition_en": "A defined semantic concept addressed by a stable lexical code."
  },
  {
   "id": "L1/P/006",
   "slug": "packet",
   "ru": "пакет",
   "en": "packet",
   "definition_en": "A serialized structure transmitted between two declared participants."
  },
  {
   "id": "L1/P/007",
   "slug": "decoder",
   "ru": "декодер",
   "en": "decoder",
   "definition_en": "A parser that maps a valid encoded form to its defined referent."
  },
  {
   "id": "L1/P/008",
   "slug": "encoder",
   "ru": "кодировщик",
   "en": "encoder",
   "definition_en": "A function mapping a defined referent to a valid encoded form."
  },
  {
   "id": "L1/P/009",
   "slug": "parse",
   "ru": "разбор сообщения",
   "en": "parse",
   "definition_en": "Structural reading of a message according to a versioned grammar."
  },
  {
   "id": "L1/P/010",
   "slug": "ambiguity",
   "ru": "неоднозначность",
   "en": "ambiguity",
   "definition_en": "More than one possible meaning or referent for a given symbol or expression."
  },
  {
   "id": "L1/P/011",
   "slug": "roundtrip",
   "ru": "обратимость",
   "en": "roundtrip",
   "definition_en": "Reconstruction of an original representation without specified information loss."
  },
  {
   "id": "L1/P/012",
   "slug": "compatibility",
   "ru": "совместимость",
   "en": "compatibility",
   "definition_en": "The ability of different protocol versions to exchange the declared subset safely."
  },
  {
   "id": "L1/P/013",
   "slug": "versioning",
   "ru": "управление версиями",
   "en": "versioning",
   "definition_en": "Explicit identification and lineage of protocol and data revisions."
  },
  {
   "id": "L1/P/014",
   "slug": "handshake",
   "ru": "согласование сессии",
   "en": "handshake",
   "definition_en": "Mutual agreement on exact protocol and source versions before use."
  },
  {
   "id": "L1/P/015",
   "slug": "transport",
   "ru": "передача",
   "en": "transport",
   "definition_en": "Movement of encoded messages across a stated communication channel."
  },
  {
   "id": "L1/P/016",
   "slug": "message",
   "ru": "сообщение",
   "en": "message",
   "definition_en": "A scoped information unit with syntax, intent and optional evidence references."
  },
  {
   "id": "L1/O/001",
   "slug": "objective",
   "ru": "цель",
   "en": "objective",
   "definition_en": "A defined desired result and its evaluation boundary."
  },
  {
   "id": "L1/O/002",
   "slug": "outcome",
   "ru": "итог",
   "en": "outcome",
   "definition_en": "A verified effect of actions, distinct from the count of actions."
  },
  {
   "id": "L1/O/003",
   "slug": "benefit",
   "ru": "польза",
   "en": "benefit",
   "definition_en": "A measured positive change relative to a declared baseline."
  },
  {
   "id": "L1/O/004",
   "slug": "cost",
   "ru": "затраты",
   "en": "cost",
   "definition_en": "Resources consumed by a defined operation under an explicit accounting model."
  },
  {
   "id": "L1/O/005",
   "slug": "accuracy",
   "ru": "точность",
   "en": "accuracy",
   "definition_en": "Agreement of an output with a declared reference or accepted ground truth."
  },
  {
   "id": "L1/O/006",
   "slug": "correctness",
   "ru": "корректность",
   "en": "correctness",
   "definition_en": "Satisfaction of stated semantic, protocol and operational requirements."
  },
  {
   "id": "L1/O/007",
   "slug": "reliability",
   "ru": "надёжность",
   "en": "reliability",
   "definition_en": "Consistent correct operation across declared conditions and repeated trials."
  },
  {
   "id": "L1/O/008",
   "slug": "reproducibility",
   "ru": "воспроизводимость",
   "en": "reproducibility",
   "definition_en": "Ability to regenerate results from specified sources and methods."
  },
  {
   "id": "L1/O/009",
   "slug": "quality",
   "ru": "качество",
   "en": "quality",
   "definition_en": "A multidimensional outcome judged against agreed acceptance criteria."
  },
  {
   "id": "L1/O/010",
   "slug": "failure",
   "ru": "сбой",
   "en": "failure",
   "definition_en": "An operation that did not meet its stated completion or correctness criteria."
  },
  {
   "id": "L1/O/011",
   "slug": "improvement",
   "ru": "улучшение",
   "en": "improvement",
   "definition_en": "A verified beneficial change without unacceptable regressions."
  },
  {
   "id": "L1/O/012",
   "slug": "efficiency",
   "ru": "эффективность",
   "en": "efficiency",
   "definition_en": "Useful verified output achieved per defined input resource."
  },
  {
   "id": "L1/O/013",
   "slug": "autonomy",
   "ru": "автономность",
   "en": "autonomy",
   "definition_en": "Ability to carry out authorized work without repeated manual intervention."
  },
  {
   "id": "L1/O/014",
   "slug": "resilience",
   "ru": "устойчивость",
   "en": "resilience",
   "definition_en": "Ability to recover valid function after interruptions or faults."
  },
  {
   "id": "L1/O/015",
   "slug": "accountability",
   "ru": "ответственность",
   "en": "accountability",
   "definition_en": "Traceability of an action and result to an actual accountable executor."
  },
  {
   "id": "L1/O/016",
   "slug": "handoff",
   "ru": "передача работы",
   "en": "handoff",
   "definition_en": "Delivery of source-linked state needed for a successor to continue work."
  }
 ]
});
