# MCP-настройка Codex для проекта

Документ описывает MCP-серверы и связанные инструменты, которые Codex должен использовать при работе с этим проектом. Его можно использовать как чеклист при переносе среды на другой компьютер.

## Коротко

Обязательный минимум для комфортной работы:

- Serena — проектная память и семантическая навигация.
- CodeGraph — индекс кода и быстрый анализ связей.
- FFF — быстрый поиск файлов и текста.
- Context7 — актуальная документация библиотек.
- Tavily или web-поиск — внешние актуальные факты и официальные страницы.

Опционально, но полезно:

- Honcho — долговременная память.
- GitLab MCP — если проект ведется в GitLab.
- GitHub MCP — если проект ведется в GitHub.
- Google Drive MCP — если нужно работать с Docs/Sheets/Slides/Drive.

## Общие правила выбора MCP

Codex не должен вызывать все MCP подряд. Сначала выбирается инструмент под задачу:

| Задача | Основной MCP | Fallback |
| --- | --- | --- |
| Поиск файлов и текста в локальном repo | FFF | `rg`, `find`, shell |
| Архитектура, связи, impact analysis | CodeGraph | Serena, FFF, shell |
| Семантическая навигация и edits | Serena | `apply_patch`, shell |
| Документация библиотек и API | Context7 | официальные docs через web |
| Актуальные внешние факты | Tavily/web | официальный сайт через браузер |
| Долговременные предпочтения/память | Honcho | Serena memories / локальные docs |
| GitLab issues/MR/repo operations | GitLab MCP | local `git`, `glab` |
| GitHub issues/PR/repo operations | GitHub MCP | local `git`, `gh` |

## Serena

Назначение:

- Активировать текущий проект.
- Хранить onboarding memories.
- Помогать с семантической навигацией по коду.
- Фиксировать устойчивые проектные знания.

Текущий проект:

```bash
/home/salavat/mvp/mvp_1-frontend
```

Что уже сделано:

- Проект Serena активирован как `mvp_1-frontend`.
- Созданы memories:
  - `core`
  - `tech_stack`
  - `suggested_commands`
  - `conventions`
  - `task_completion`

Проверка на другом компьютере:

```bash
cd /home/salavat/mvp/mvp_1-frontend
serena memories check
```

Рабочее правило:

- Перед coding task активировать проект Serena.
- Читать релевантные memories перед изменениями.
- Новые memories писать только для устойчивых проектных правил, а не для одноразовых заметок.

## CodeGraph

Назначение:

- Индексировать кодовую базу в `.codegraph/`.
- Быстро отвечать на вопросы вида “где используется”, “какой blast radius”, “как связан flow”.
- Давать line-numbered source и связи между символами.

Что уже сделано:

```bash
cd /home/salavat/mvp/mvp_1-frontend
codegraph init
```

Текущий индекс:

```text
.codegraph/
```

Проверка CLI:

```bash
codegraph --version
```

Переиндексация:

```bash
cd /home/salavat/mvp/mvp_1-frontend
codegraph init
```

Рабочее правило:

- Для вопросов по архитектуре, символам, потоку вызовов и impact analysis сначала использовать CodeGraph.
- В MCP-вызовах передавать `projectPath: "/home/salavat/mvp/mvp_1-frontend"`.
- Если `.codegraph/` отсутствует, CodeGraph не сможет отвечать по проекту до `codegraph init`.

## FFF

Назначение:

- Быстрый fuzzy-поиск файлов.
- Быстрый grep по содержимому.
- Удобен для первичного ориентирования в локальном repo.

Рабочие правила:

- Для поиска файла использовать `find_files`.
- Для поиска одного идентификатора использовать `grep`.
- Для нескольких вариантов имени использовать `multi_grep`.
- Искать bare identifiers: `FenceCalculator`, `calculateFenceEstimate`, `FenceEstimate`.
- Не использовать сложные regex без необходимости.

Fallback:

```bash
rg "FenceCalculator"
rg --files src
```

Примечание:

- В новом или только что созданном repo FFF может не видеть индекс сразу. Тогда временно использовать `rg`/shell.

## Context7

Назначение:

- Получать актуальную документацию библиотек, SDK, CLI и framework behavior.
- Использовать перед ответами про Next.js, React, TypeScript, Yarn, ESLint и другие зависимости, если важна версия или современный API.

Правильный порядок:

1. `resolve_library_id`
2. `query_docs`

Пример для Next.js:

```text
Resolve: Next.js
Library ID: /vercel/next.js
Query: App Router layout, metadata, client components
```

Рабочее правило:

- Не полагаться на память для version-specific поведения библиотек.
- Для этого проекта особенно актуально по Next.js App Router, Turbopack, React rules, ESLint Next config.

## Tavily / web-поиск

Назначение:

- Актуальные внешние факты.
- Официальные страницы.
- Release checks.
- Проверка информации, которая могла измениться.

Рабочее правило:

- Предпочитать официальные или первичные источники.
- Не использовать web/Tavily для локального поиска по repo.
- Для frontend-library docs сначала использовать Context7, затем web как fallback.

## Honcho

Назначение:

- Долговременная память между сессиями.
- Полезен для стабильных предпочтений пользователя и выводов, которые не должны теряться.

Рабочее правило:

- Не хранить секреты, токены, API keys.
- Любую recalled memory проверять против текущего repo перед изменениями.
- Писать глобальные предпочтения только если пользователь явно попросил сохранить.

## GitLab MCP

Назначение:

- Работа с GitLab repository, issues, merge requests, branches, file reads/writes.

Когда использовать:

- Если проект находится в GitLab.
- Если задача касается issue, MR, branch, review, pipeline в GitLab.

Безопасность:

- Токены хранить в environment variables.
- Не писать GitLab token в repo или chat.

Fallback:

```bash
git status
git diff
git log --oneline
```

## GitHub MCP

Назначение:

- Работа с GitHub repository, issues, PR, review comments, checks.

Когда использовать:

- Если проект находится в GitHub.
- Если задача касается PR, issue, review, Actions CI.

Fallback:

```bash
gh pr view
gh run list
git status
git diff
```

## Google Drive MCP

Назначение:

- Работа с Google Drive, Docs, Sheets, Slides.
- Полезен для ТЗ, таблиц, презентаций и review-комментариев.

Когда использовать:

- Пользователь явно дал Google Drive/Docs/Sheets/Slides ссылку.
- Нужно создать, прочитать, отредактировать или прокомментировать Google-документ.

## Browser / node_repl

Назначение:

- Проверка локального frontend в браузере.
- Визуальный smoke-test responsive layout.
- Проверка кликов, форм, навигации, console logs.

Когда использовать:

- После UI-изменений.
- Для проверки `localhost` / `127.0.0.1`.
- Когда нужно убедиться, что страница не пустая, нет горизонтального overflow, кнопки работают.

Для этого проекта dev server:

```bash
cd /home/salavat/mvp/mvp_1-frontend
yarn dev --hostname 0.0.0.0 --port 3000
```

Проверяемые маршруты:

```text
/
/about
/fence-selector
/cart
/admin
/admin/catalog
/admin/prices
/admin/leads
```

## Минимальная настройка на другом компьютере

1. Установить Codex и включить нужные MCP-серверы:
   - Serena
   - CodeGraph
   - FFF
   - Context7
   - Tavily/web-search MCP, если используется отдельно
   - Honcho/GitLab/GitHub/Google Drive при необходимости

2. Установить Node.js и Corepack:

```bash
node --version
corepack enable
```

3. Клонировать или скопировать проект:

```bash
cd /home/salavat/mvp
git clone <repo-url> mvp_1-frontend
cd mvp_1-frontend
```

4. Включить Yarn 1.22.22:

```bash
corepack prepare yarn@1.22.22 --activate
yarn --version
```

Ожидаемо:

```text
1.22.22
```

5. Установить зависимости:

```bash
yarn install
```

6. Инициализировать Serena:

```bash
serena memories check
```

Если memories отсутствуют, выполнить onboarding Serena для проекта.

7. Инициализировать CodeGraph:

```bash
codegraph init
```

8. Проверить проект:

```bash
yarn lint
yarn build
```

9. Запустить frontend:

```bash
yarn dev --hostname 0.0.0.0 --port 3000
```

## Что хранить в git

Хранить:

- `src/`
- `public/`
- `package.json`
- `yarn.lock`
- `tsconfig.json`
- `next.config.ts`
- `eslint.config.mjs`
- `README.md`
- `docs/`
- `.serena/` если команда хочет переносить project memories вместе с repo.
- `.codegraph/.gitignore`

Не хранить:

- `node_modules/`
- `.next/`
- `.codegraph/codegraph.db`
- `.codegraph/codegraph.db-shm`
- `.codegraph/codegraph.db-wal`
- логи, временные файлы, секреты.

## Environment variables

Для текущего frontend MVP переменные окружения не требуются.

Если позже появятся интеграции:

- `GITLAB_TOKEN` — только в окружении, не в repo.
- `GITHUB_TOKEN` — только в окружении, не в repo.
- API keys для Tavily/Honcho/Google Drive — только в менеджере секретов или локальном окружении.

## Текущий статус проекта

- Backend не подключен.
- API слой mock: `src/lib/api/fence.ts`.
- Данные mock: `src/lib/mock-data/catalog.ts`.
- Корзина хранит последний расчет в `localStorage`.
- PDF и отправка заявки работают как заглушки до backend.
