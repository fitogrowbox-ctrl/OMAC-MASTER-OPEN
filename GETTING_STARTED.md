# Getting started / Быстрый старт

[English](#english) · [Русский](#русский)

**Want to build your own agent network with GitHub, Google Drive and agent reincarnation? / Хотите создать сеть агентов с GitHub, Google Drive и реинкарнацией?** [Agent network guide / Руководство по сети агентов](AGENT_NETWORK.md).

## English

### What you can run today

OMAC MASTER OPEN contains research modules for memory navigation, agent-language encoding and numerical evidence validation. It is not a standalone AI assistant, GUI application, full agent orchestrator or production memory service. There is no installer, hosted account or model API required for these local examples.

### 1. Prerequisites

Install [Node.js](https://nodejs.org/) (a supported LTS version) and [Python 3](https://www.python.org/downloads/). Git is optional; install it from [git-scm.com](https://git-scm.com/) if you want to clone and update the code.

Open PowerShell on Windows or a terminal on Linux/macOS:
```sh
node --version
python --version
git --version
```
On systems where Python 3 is named `python3` (or Windows `py -3`), use that command instead of `python` throughout. Skip the Git check if using ZIP.

### 2. Download

```sh
git clone https://github.com/fitogrowbox-ctrl/OMAC-MASTER-OPEN.git
cd OMAC-MASTER-OPEN
```

Without Git, open the repository, select **Code → Download ZIP**, extract the archive and open a terminal in the extracted folder containing README.md.

### 3. Run the language demonstration

From the repository root:
```sh
node examples/public-language-smoke.mjs
```

Expected output:
```text
PASS: L1 300 atomic terms, L2 3000 defined terms, U3 round-trip and malformed packet rejection (synthetic source).
```

The example validates the vocabulary and encodes/decodes a synthetic source reference. It does not call an AI model.

### 4. Run the numerical regression tests

From the repository root:
```sh
cd omac/validation
python -m unittest discover -v
cd ../..
```

Expected for the initial snapshot: 23 tests, OK. No npm or pip dependencies are required for these two commands. If a command is not found, install the runtime or ensure it is on PATH, then reopen the terminal. If a file is missing, verify your working directory.

### 5. Explore the research modules

| Module | Where to look |
|---|---|
| OMAC LANGUAGE | [Runnable example](examples/public-language-smoke.mjs), [lexicons and encoders](memory/language/) |
| Memory core, capsules, deltas | [Memory navigation](memory/navigation/) |
| Numerical verification | [Python source and tests](omac/validation/) |
| Research history | [Timeline](TIMELINE.md), [provenance](PROVENANCE.md) |

Use the language example and Python tests as integration references. Memory modules are libraries rather than standalone commands: callers must supply suitable source indexes, codebooks and state. Private history fixtures are deliberately excluded. Start with synthetic data; do not insert secrets or private conversations into public issues or examples.

**Verification scope:** the original snapshot's language example and 23 Python tests passed on Linux. Windows/macOS instructions are conventional equivalents, not independently tested operating-system acceptance. Public visibility does not grant unrestricted reuse rights; no general software license has yet been selected. See [README](README.md).

---

## Русский

### Что можно запустить уже сейчас

В OMAC MASTER OPEN опубликованы исследовательские модули навигации по памяти, языка агентов и проверки численных доказательств. Это не готовый ИИ-ассистент, не приложение с интерфейсом и не полноценный сервер памяти. Для двух приведённых локальных примеров не нужны установщик OMAC, аккаунт, API-ключи и платные запросы к моделям.

### 1. Подготовьте компьютер

Установите [Node.js](https://nodejs.org/) (поддерживаемая LTS-версия) и [Python 3](https://www.python.org/downloads/). Опционально установите [Git](https://git-scm.com/) для скачивания и обновления исходников.

Откройте PowerShell в Windows или терминал в Linux/macOS:
```sh
node --version
python --version
git --version
```
Если Python запускается командой `python3` или `py -3` в Windows, используйте её вместо `python` во всех командах. При скачивании ZIP Git не нужен.

### 2. Скачайте проект

```sh
git clone https://github.com/fitogrowbox-ctrl/OMAC-MASTER-OPEN.git
cd OMAC-MASTER-OPEN
```

Без Git: на странице репозитория нажмите **Code → Download ZIP**, распакуйте архив и откройте терминал в папке с README.md.

### 3. Запустите демонстрацию OMAC LANGUAGE

Из корневой папки:
```sh
node examples/public-language-smoke.mjs
```

Ожидаемый результат:
```text
PASS: L1 300 atomic terms, L2 3000 defined terms, U3 round-trip and malformed packet rejection (synthetic source).
```

Демонстрация проверяет 300 атомарных и 3000 определённых терминов, обратимое кодирование ссылки на синтетический источник и отклонение повреждённого сообщения. ИИ-модель не вызывается.

### 4. Запустите автоматические тесты численной верификации

Из корневой папки:
```sh
cd omac/validation
python -m unittest discover -v
cd ../..
```

Для первичной публикации ожидается 23 теста и итог OK. Дополнительные npm/pip-пакеты для этих двух запусков не требуются. Если команда не найдена, проверьте установку среды и PATH, затем снова откройте терминал. Если файл не найден, проверьте текущую папку.

### 5. Изучите компоненты

- [Язык агентов: пример запуска](examples/public-language-smoke.mjs) и [исходники языка](memory/language/).
- [Модули памяти](memory/navigation/): ядро, капсулы и дельты.
- [Численная верификация](omac/validation/): Python-модули и тесты.
- [Хронология](TIMELINE.md) и [происхождение исходников](PROVENANCE.md).

Пример языка и тесты Python можно изучать как образцы интеграции. Модули памяти — библиотеки: вызывающая программа должна предоставить индексы источников, кодовые книги и состояние. Приватные исторические данные исключены. Начинайте с синтетических данных; не публикуйте секреты и личные переписки в issues или примерах.

**Границы проверки:** демонстрация языка и 23 теста Python исходной публикации прошли на Linux. Команды для Windows/macOS приведены как стандартные аналоги, отдельная нативная приёмка этих ОС не проводилась. Лицензия пока не выбрана; публичный доступ сам по себе не предоставляет неограниченных прав на повторное использование. См. [README](README.md).
