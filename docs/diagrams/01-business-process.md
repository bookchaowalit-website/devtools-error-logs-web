# 01 — Business process (As-Is / To-Be)

devtools-error-logs-web คือบอร์ดตัวอย่าง "signal room" ที่แสดงสัญญาณ error ตัวอย่าง 4 รายการที่เขียนไว้ในโค้ด (ไม่มี ingestion) ผู้เยี่ยมชมเลือกช่วงเวลา 24h / 7d / 30d และเปิดรายละเอียดของสัญญาณในแผง incident ได้ และ `/api/mcp` ให้ข้อมูลตัวอย่างชุดเดียวกัน

Last reviewed: 2026-11-28 · commit `1832177`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart LR
  V["Visitor browser"] --> PAGE["GET / ErrorBoard (Dashboard shell)"]
  LOGS["lib/error-logs.ts LOGS (4 sample rows)"] --> PAGE
  PAGE --> WIN["window switch 24h / 7d / 30d"]
  WIN --> RANGE["logsInRange: 24h = newest 3, 7d and 30d = all 4"]
  RANGE --> BOARD["signal table, status counts, chart"]
  BOARD --> PICK["pickSelected: chosen row, else first visible"]
  PICK --> PANEL["incident panel: state, name, detail, service, time"]
  AGENT["MCP client"] --> RPC["POST /api/mcp JSON-RPC"]
  RPC -->|"get_all, get_by_id, in_range"| LOGS
  RPC -->|"unknown tool, bad range or id, unknown method, bad JSON"| ERR["HTTP 400 JSON-RPC error"]
  V -->|"/more-projects"| REDIR["308 redirect to bookchaowalit.com"]
  PAGE -.->|"errors only, if DSN set"| SENTRY["Sentry (PII scrubbed)"]
  PUSH["push or PR to main"] --> CI["GitHub CI: lint, typecheck, tests with coverage gate, build, security scan"]
```

Sources: `lib/error-logs.ts`, `components/error-board.tsx`, `components/dashboard-shell.tsx`, `app/page.tsx`, `app/api/mcp/route.ts`, `next.config.ts`, `lib/sentry.ts`, `.github/workflows/ci.yml`, `README.md`, `PRODUCT.md`

ข้อเท็จจริงสำคัญจากโค้ด:

- ไม่มีการรับ error จริง ไม่มี storage; เลือกช่วงเวลาหรือโหลดซ้ำแล้วสถานะไม่ถูกเก็บ; ตัวเลขและเวลาเป็นค่าคงที่ในโค้ด
- README ระบุ `app/more-projects/page.tsx` แต่ไฟล์นี้ไม่มีใน repo; พฤติกรรมจริงคือ redirect ใน `next.config.ts`
- ไม่มี workflow deploy ใน repo; ตาม PRODUCT.md (2026-10-23) deploy ด้วย Vercel CLI และ Git link ชี้ repo เก่า [ต้องยืนยัน] สถานะวันนี้
- `NEXT_PUBLIC_SENTRY_DSN` บน production: [ต้องยืนยัน]

## To-Be (จาก PRODUCT.md §Live URL and deploy state)

```mermaid
flowchart LR
  PUSH["push to main"] --> CI["GitHub CI"]
  CI --> GIT["Vercel Git link to devtools-error-logs-web"]
  GIT --> LIVE["error-logs.bookchaowalit.com runs latest main"]
```

Sources: `PRODUCT.md` (owner action D9)

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | deploy ด้วย CLI และ Git link ชี้ repo เก่า (site ตามหลัง main) → เชื่อม Vercel Git กับ `devtools-error-logs-web` | decide | owner | `PRODUCT.md` owner action D9 [ต้องยืนยัน] สถานะปัจจุบัน |
| G2 | README อ้าง `app/more-projects/page.tsx` ที่ไม่มีใน repo → README ตรงกับโค้ด (redirect ใน `next.config.ts`) | todo | claude | `README.md` §Code map; `next.config.ts` |

## Open questions

- Vercel Git link ของโปรเจกต์ `bookchaowalit-error-logs-frontend` ยังชี้ repo เก่าอยู่หรือไม่
- `NEXT_PUBLIC_SENTRY_DSN` ตั้งบน production หรือไม่
