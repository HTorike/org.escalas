# ⛽ Gas Station Schedule Organizer — project status

> An app for building work schedules for gas stations, respecting sector qualifications, minimum coverage, and Brazil's 5x2 rest rules.
> **Current phase:** Phase 0 — pure JavaScript domain logic, no interface and no server yet. The core comes first; interface, API, and database come later, calling the same functions.
> *Updated on Dec 29, 2026.*

## 🗺️ Where we are

```mermaid
flowchart LR
    A[✅ Month schedule map] --> B[✅ Data model]
    B --> C[✅ Flows and endpoints designed]
    C --> D[🔨 In-memory registry]
    D --> E[⏳ Schedule rules]
    E --> F[⏳ Build the month schedule]
    F --> G[⏳ Absence coverage]
    G --> H[🔮 SQLite persistence]
    H --> I[🔮 API and interface]
```

## ✅ Done so far

### Design
- [x] **Month schedule map** — `montarEscalaDoMes` designed top-down, built bottom-up
- [x] **Data model** — 4 entities: Employee, Sector, Shift, and Assignment
- [x] **Flowcharts** — register an employee, build the month schedule, absence and coverage
- [x] **Endpoints designed** from the flows (none exist yet; this is the future API design)

### Code
- [x] `src/regras.js` — **`temAptidao(funcionario, setor)`** done and tested
  - Ana with qualifications `["Pista"]` → `true` for `"Pista"`, `false` for `"Loja"`
- [x] `src/dados.js` — in-memory base started: `setores` list + `proximoIdSetor` counter
- [x] **`adicionarSetor(nome)`** done and tested
  - Pista → `{ id: 1, nome: "Pista" }`
  - Pista again → `{ erro: "O setor Pista já está cadastrado." }`
  - Loja, RH, Financeiro → ids 2, 3, and 4, with no duplicate Pista

## 🔨 In progress

- [ ] In-memory registry (`src/dados.js`), in this order: **sectors ✅ → shifts → employees**
  - The order follows dependencies: an employee holds qualifications (sectors) and a habitual shift, so both must exist first to be validated.

## ⏳ Pending — the MVP path

### Registry
- [ ] `adicionarTurno` — same pattern as sector, with `nome`, `inicio`, `fim`, and `minimoPorSetor`
- [ ] `adicionarFuncionario` — validates qualifications and habitual shift against existing records
- [ ] List, search, and deactivate records (`ativo: false`, without erasing history)

### Rules (`src/regras.js`)
- [ ] `contarDiasTrabalhados` — receives everyone's assignment list plus the employee, returns how many days they worked
- [ ] `temChoqueDeHorario` — schedule clash check
- [ ] `respeitaLimiteEFolga` — never more than 5 worked days, mandatory day off after reaching 5
- [ ] `podeTrabalhar` — combines the rules above into a single answer

### Schedule and coverage
- [ ] `montarEscalaDoMes` — habitual shift with rotating days off as the base; balance within the shift; move someone to another shift only to close minimum coverage; an unfilled slot becomes an **alert**, never a silent rule violation
- [ ] Absence coverage — valid candidates respecting qualifications and the 5x2 limits; block anyone who would reach 5 days and is already scheduled the next day

### After the MVP
- [ ] File/SQLite persistence, keeping the same record shape as the in-memory base
- [ ] API with the endpoints already designed
- [ ] Interface, with a company view and, in the future, an employee view

## 🧭 Decisions already made

| Decision | How it works |
|---|---|
| Configuration | Sectors, shifts, and minimums are registered by the user; nothing is hardcoded |
| Qualifications | A list of sector names on the employee, e.g. `["Pista", "Loja"]` |
| Schedule generation | Combine both: habitual shift + rotating days off, moving someone only when needed and valid |
| Moving shifts | Balance weekends/hours within the shift; leave the habitual shift only to close minimum coverage |
| 5x2 in coverage | Never exceed 5 worked days counting the coverage; mandatory day off the next day; block a candidate already scheduled that day |
| Identity | Every record has its own `id`; names repeat and change, ids do not |
| Id generation | A per-entity counter that only moves forward and never reuses an id, like database autoincrement |
| Registry contract | Receives only user-provided data, returns the created record `{ id, ... }`; a duplicate returns `{ erro: "..." }` and stores nothing |
| Day off | The absence of an assignment that day, not a record of its own |

## ❓ Decisions still open

- [ ] Does an assignment's `dia` start as a day-of-month number or a full date?
- [ ] Do qualifications store the sector name or the sector `id`?
- [ ] Does `minimoPorSetor` stay inside Shift or become its own entity?

## ⚠️ Known risks, noted for later

> Review agreement: every piece of code is reviewed for what could break it in the future. These items were identified and **deliberately postponed** to focus on the MVP.

- [ ] **Exact name comparison** — `"pista"`, `"PISTA"`, and `" Pista "` still create duplicates. Designed fix: `trim()` + lowercase comparison on both sides, store the cleaned name.
- [ ] **Empty or non-text names** — `adicionarSetor("")` and `adicionarSetor(123)` are still accepted. Fix: validate first and return `{ erro: ... }`.
- [ ] **Accents and inner spaces** — `"Písta"` ≠ `"Pista"`. Future fix: strip accents in the comparison version.
- [ ] **Persistence** — the list and the id counter must be saved and restored together, or SQLite takes over counting; otherwise ids repeat after a restart.

## 📁 Current structure

```text
org-escalas/
├── README.md          ✅ map and decisions
├── STATUS.md          ✅ this file
└── src/
    ├── regras.js      ✅ temAptidao
    └── dados.js       🔨 adicionarSetor done; shifts and employees next
```

Planned, not created yet: `src/escala.js`, `src/cobertura.js`, `testes/`.
