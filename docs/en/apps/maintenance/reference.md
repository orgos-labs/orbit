---
description: "Menus, roles, records and statuses."
---

# Maintenance Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Work orders | Everyone |
| Regular checks | Technician |
| Equipment | Technician |
| Downtime and cost | Technician |
| Checklists | Maintenance manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Maintenance manager | `admin` |
| Technician | `worker` |
| Reports problems | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Regular checks | Work orders that make themselves, by date or by usage |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Make the work orders that are due |

## Records

### Equipment

Added by: Technician.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Code | Text |  |
| Where it is | Text |  |
| Meter (hours, km, …) | Number |  |
| In Asset Orbit | Link to any app |  |
| Notes | Long text |  |

### Checklists

Added by: Maintenance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Steps \* | Rows |  |

### Regular checks

Added by: Maintenance manager.

| Field | Kind | Good to know |
|---|---|---|
| What is done \* | Text |  |
| Equipment \* | Record in this app |  |
| Repeat by \* | Choice | Date, Usage (meter) |
| Every \* | Number |  |
| Unit, for dates \* | Choice | Days, Weeks, Months, Years |
| Next on | Date |  |
| Next at (meter) | Number |  |
| Make the order this many days before | Number |  |
| Usually done by | Person |  |
| Checklist | Record in this app |  |
| Running | Yes or no |  |

### Work orders

Numbered `WO-…`. Added by: Reports problems.

| Field | Kind | Good to know |
|---|---|---|
| What is wrong, or what to do \* | Text |  |
| Equipment | Record in this app |  |
| Where | Text |  |
| How urgent \* | Choice | When there is time, Normal, Soon, Work has stopped |
| Tell us more | Long text |  |
| Technician | Person |  |
| Due | Date |  |
| Cause | Text |  |
| What was done | Long text |  |

Filled in by the app: Cost, Reported from.

Statuses: Reported → Being worked on → Waiting for parts → Done → Not needed

| Action | From | To | Who |
|---|---|---|---|
| Start | Reported, Waiting for parts | Being worked on | Technician |
| Wait for parts | Being worked on | Waiting for parts | Technician |
| Finish | Reported, Being worked on, Waiting for parts | Done | Technician |
| Not needed | Reported | Not needed | Maintenance manager |
| Open again | Done, Not needed | Reported | Technician |

### Parts, hours and costs

Added by: Technician.

| Field | Kind | Good to know |
|---|---|---|
| Kind \* | Choice | Part, Hours, Outside help |
| What \* | Text |  |
| Quantity or hours \* | Quantity |  |
| Price for one | Money |  |

Filled in by the app: From stock.
