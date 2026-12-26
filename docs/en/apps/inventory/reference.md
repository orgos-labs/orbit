---
description: "Menus, roles, records and statuses."
---

# Inventory Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Items | Everyone |
| Movements | Everyone |
| Counts | Stock keeper |
| Lots and expiry | Everyone |
| To sort | Stock keeper |
| Places | Stock manager |
| Categories | Stock manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Stock manager | `admin` |
| Stock keeper | `member` |
| Can look | `viewer` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Lots and expiry | Use the oldest first, and find a lot quickly |
| Stock counts | Count a shelf, compare, and correct |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Tell people about lots that run out |

## Records

### Categories

Added by: Stock manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Places

Added by: Stock manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Where it is | Text |  |
| Used when nothing else is chosen | Yes or no |  |

### Items

Added by: Stock keeper.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Code | Text | Made for you when left empty |
| Barcode | Text |  |
| Category | Record in this app |  |
| Unit \* | Text |  |
| Tell me when there are fewer than | Quantity |  |
| Has lots or an expiry date | Yes or no |  |
| Other names on bills and orders | Labels |  |
| Notes | Long text |  |

Filled in by the app: In stock, Average cost.

### Lots

Added by: Stock manager.

| Field | Kind | Good to know |
|---|---|---|
| Lot \* | Text |  |
| Item \* | Record in this app | Fixed after the first status |
| Expires | Date |  |

Filled in by the app: In stock.

### Movements

Added by: Stock manager.

| Field | Kind | Good to know |
|---|---|---|
| Item | Text |  |
| Item \* | Record in this app |  |
| Kind \* | Choice | Received, Taken out, Returned, Corrected, Moved, Counted |
| Quantity \* | Quantity |  |
| Place \* | Record in this app |  |
| Lot | Record in this app |  |
| Day \* | Date |  |
| Reason | Text |  |
| Price for one | Money |  |
| From | Link to any app |  |

### Counts

Numbered `CN-…`. Added by: Stock keeper.

| Field | Kind | Good to know |
|---|---|---|
| What is counted \* | Text |  |
| Place \* | Record in this app |  |
| Only this category | Record in this app |  |
| Hide what the system expects | Yes or no |  |

Statuses: Counting → Stock corrected → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Finish | Counting | Stock corrected | The app itself |
| Cancel | Counting | Cancelled | Stock keeper |

### Lines to sort

Added by: Stock manager.

| Field | Kind | Good to know |
|---|---|---|
| What it was called \* | Text |  |
| Quantity \* | Quantity |  |
| Kind \* | Choice | Received, Taken out, Returned, Corrected, Moved, Counted |
| Price | Money |  |
| Day \* | Date |  |
| From | Link to any app |  |
