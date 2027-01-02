# ⛽ Gas Station Schedule Organizer

> An app for building work schedules for gas stations, respecting sector qualifications, minimum coverage, and Brazil's 5x2 rest rules.
> **Current phase:** Phase 0 — pure JavaScript domain logic, no interface and no server yet. The core comes first; interface, API, and database come later, calling the same functions.
> *Updated on Jan 2, 2027.*

## 🗺️ Where we are

```mermaid
flowchart LR
    A[✅ Month schedule map] --> B[✅ Data model]
    B --> C[✅ Flows and endpoints designed]
    C --> D[✅ In-memory registry]
    D --> E[🔨 Schedule rules]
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
- [x] `src/dados.js` — in-memory base with lists and id counters for sectors, shifts, and employees
- [x] **`adicionarSetor(nome)`** done and tested
  - Standardizes sector names to lowercase and blocks duplicates
  - Pista, Loja, RH, and Financeiro → ids 1, 2, 3, and 4; a case variation of Pista is rejected
- [x] **`adicionarTurno(nome, inicio, fim, minimoPorSetor)`** done and tested
  - A duplicate shift is defined by the same start and end times
  - Minimum coverage per sector is stored as an object; the total is calculated when needed
- [x] **`adicionarFuncionario(nomeCompleto, aptidoes, turnoHabitualId)`** done, tested, and pushed to GitHub
  - Validates the shift by `id` and every qualification against registered sectors
  - Ignores letter case and surrounding spaces when checking qualifications
  - Stores the registered sector name, starts with `ativo: true`, and allows duplicate names with different ids
  - A validation error stores no employee and consumes no id
- [x] **`desativarFuncionario(id, nomeCompleto)`** done and tested
  - Uses the id plus full name as a safety check, ignoring letter case and surrounding spaces in the name
  - Returns an error and changes nothing when the id/name pair is not found or the employee is already inactive
  - Sets `ativo: false`, returns the updated employee, and never deletes the record
- [x] **`listarFuncionariosAtivos(funcionarios)`** done, tested, and pushed to GitHub
  - Receives the employee list and returns a fresh list containing only active employees
  - Repeated calls do not duplicate employees, and the original registry is unchanged
  - Returns an empty list when nobody is active
- [x] `src/regras.js` — **`contarDiasTrabalhados(atribuicoes, funcionarioId)`** done and tested
  - Derives the count from the assignment list instead of storing a worked-days total on the employee
  - Multiple assignments on the same calendar day count as one worked day for the 5x2 rule
  - Returns `0` when the employee is absent from the period or the assignment list is empty

## 🔨 In progress

- [ ] Schedule rules (`src/regras.js`): **qualifications ✅ → worked days ✅ → schedule clash → 5x2 limit → combined eligibility**
  - The registry now supplies the active employees, and assignments supply the worked-days history.

## ⏳ Pending — the MVP path

### Registry
- [ ] Search records by id when schedule building and persistence need direct lookup

### Rules (`src/regras.js`)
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
| Worked days | Calculated from assignments by `funcionarioId`; multiple assignments on the same calendar day count once |
| Assignment date | Full date in `YYYY-MM-DD` format in current tests, so month boundaries cannot merge different days |

## ❓ Decisions still open

- [ ] Do qualifications store the sector name or the sector `id`?
- [ ] Does `minimoPorSetor` stay inside Shift or become its own entity?

## ⚠️ Known risks, noted for later

> Review agreement: every piece of code is reviewed for what could break it in the future. These items were identified and **deliberately postponed** to focus on the MVP.

- [ ] **Sector-name normalization** — on Jan 2, 2027, Patrick decided to skip refining this for now because this is an MVP, and said he has a better idea for handling it later. Sector names are currently stored in lowercase after removing every character outside A-Z/a-z, which can erase accents, spaces, numbers, and punctuation and can accept an empty normalized name.
- [ ] **Name consistency across modules** — sectors and qualifications are stored in lowercase, while current `minimoPorSetor` keys and the exact comparison in `temAptidao` still use capitalized names. Resolve this together with normalization, before schedule building depends on those lookups.
- [ ] **Empty or non-text names** — invalid input can still be accepted or break normalization. Fix: validate first and return `{ erro: ... }`.
- [ ] **Accents and inner spaces** — there is not yet one complete, shared rule. Resolve together with normalization.
- [ ] **Duplicated sector state** — the `setores` list and the `nomesSetores` set must stay synchronized through removal, editing, and persistence.
- [ ] **Persistence** — lists and id counters must be saved and restored together, or SQLite takes over counting; otherwise ids repeat after a restart.

## 📁 Current structure

```text
org-escalas/
├── README.md          ✅ English README and project status
└── src/
    ├── regras.js      ✅ temAptidao and contarDiasTrabalhados
    └── dados.js       ✅ sector, shift, and employee registry, deactivation, and active-employee listing
```

Planned, not created yet: `src/escala.js`, `src/cobertura.js`, `testes/`.
