---
type: llm
focus: trace
weight: 1
---

Every insert is guarded (WHERE NOT EXISTS or ON CONFLICT), so running the migration twice adds nothing.
