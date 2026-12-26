---
description: "Menus, roles, records and statuses."
---

# Budget Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Years | Sees every budget |
| Transfers | Everyone |
| To sort | Budget manager |
| Teams | Budget manager |
| Categories | Budget manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Budget manager | `admin` |
| Sees every budget | `viewer` |
| Own budgets only | `member` |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Budget transfers | Can depend on the amount |

## Records

### Teams

Added by: Budget manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Categories

Added by: Budget manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Budget years

Added by: Budget manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| First day \* | Date |  |
| Compare requests with \* | Choice | The whole year, The months so far |
| Notes | Long text |  |

Statuses: Being planned → In use → Closed

| Action | From | To | Who |
|---|---|---|---|
| Start using it | Being planned | In use | Budget manager |
| Plan again | In use | Being planned | Budget manager |
| Close the year | In use | Closed | Budget manager |
| Open again | Closed | In use | Budget manager |

### Budgets

Found inside another record. Added by: Budget manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Team | Record in this app |  |
| Category | Record in this app |  |
| Owner | Person |  |
| Anyone may ask to spend from it | Yes or no |  |
| When a request goes over \* | Choice | Warn, Stop |
| Expense categories counted here | Labels |  |

Filled in by the app: Planned at first.

### Entries

Found inside another record. Added by: Budget manager.

| Field | Kind | Good to know |
|---|---|---|
| What \* | Text |  |
| Budget | Record in this app |  |
| Kind \* | Choice | Reserved, Spent |
| Amount before VAT \* | Money |  |
| Day \* | Date |  |

Filled in by the app: Category it came with, From.

### Transfers

Numbered `BT-…`. Added by: Own budgets only.

| Field | Kind | Good to know |
|---|---|---|
| From (empty: new money) | Record in this app |  |
| To (empty: give back) | Record in this app |  |
| Amount \* | Money |  |
| Reason \* | Text |  |

Filled in by the app: Counted on, Answer.

Statuses: Waiting for approval → Moved → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Approve | Waiting for approval | Moved | The app itself |
| Refuse | Waiting for approval | Refused | The app itself |
| Cancel | Waiting for approval | Cancelled | Own budgets only |
