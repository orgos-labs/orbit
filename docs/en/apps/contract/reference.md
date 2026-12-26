---
description: "Menus, roles, records and statuses."
---

# Contract Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Coming up | Everyone |
| Contracts | Everyone |
| Obligations | Everyone |
| Kinds | Contract manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Contract manager | `admin` |
| Own and shared contracts | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Obligations | What each side must do, by when, and who looks after it |
| Amendments | Changes agreed after signing, kept with the contract |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Contracts before signing | Can depend on the amount |
| Amendments before signing | Can depend on the amount |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind owners of renewals and obligations |

## Records

### Kinds

Added by: Contract manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Contracts

Numbered `CT-…`. Added by: Own and shared contracts.

| Field | Kind | Good to know |
|---|---|---|
| What it is about \* | Text |  |
| The other side \* | Text |  |
| Their tax ID | Text |  |
| Kind | Record in this app |  |
| Value | Money |  |
| Starts | Date |  |
| Ends | Date |  |
| Days of notice before it ends | Number |  |
| Renews by itself for (months) | Number | 0 means that it ends |
| Remind this many days before the notice day | Number |  |
| Owner | Person |  |
| Summary | Long text |  |
| Labels | Labels |  |

Filled in by the app: Decide by, Signed on, Answer, Why it ended.

Statuses: Draft → In review → Ready to sign → In force → Ended → Not signed

| Action | From | To | Who |
|---|---|---|---|
| Send for review | Draft | In review | Own and shared contracts |
| Take it back | In review | Draft | Own and shared contracts |
| Approve | In review | Ready to sign | The app itself |
| Send back | In review | Draft | The app itself |
| It is signed | Ready to sign | In force | Own and shared contracts |
| Change the text | Ready to sign | Draft | Own and shared contracts |
| Renew | In force, Ended | In force | Own and shared contracts |
| End it | In force | Ended | Own and shared contracts |
| Reached its last day | In force | Ended | The app itself |
| Not going ahead | Draft, In review, Ready to sign | Not signed | Own and shared contracts |
| Start again | Not signed | Draft | Own and shared contracts |

### Obligations

Found inside another record. Added by: Own and shared contracts.

| Field | Kind | Good to know |
|---|---|---|
| What must be done \* | Text |  |
| Contract \* | Record in this app |  |
| Who does it \* | Choice | We do it, They do it |
| Due \* | Date |  |
| Again every \* | Choice | Once only, Month, Quarter, Half year, Year |
| Looked after by | Person |  |
| Amount | Money |  |
| Notes | Long text |  |

Filled in by the app: Done on.

Statuses: To do → Done → Not met

| Action | From | To | Who |
|---|---|---|---|
| Done | To do, Not met | Done | Own and shared contracts |
| It was not met | To do | Not met | Own and shared contracts |
| Not done yet | Done, Not met | To do | Own and shared contracts |

### Amendments

Numbered `AM-…`. Found inside another record. Added by: Own and shared contracts.

| Field | Kind | Good to know |
|---|---|---|
| What changes \* | Text |  |
| Contract \* | Record in this app |  |
| In detail | Long text |  |
| New last day | Date |  |
| New value | Money |  |
| In force from | Date |  |

Filled in by the app: Answer.

Statuses: Draft → In review → Ready to sign → Signed

| Action | From | To | Who |
|---|---|---|---|
| Send for review | Draft | In review | Own and shared contracts |
| Approve | In review | Ready to sign | The app itself |
| Send back | In review | Draft | The app itself |
| Take it back | In review, Ready to sign | Draft | Own and shared contracts |
| It is signed | Ready to sign | Signed | Own and shared contracts |
