---
description: "Menus, roles, records and statuses."
---

# Attendance Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Today | Staff |
| Timesheets | Staff |
| Leave | Staff |
| Team calendar | Staff |
| Shifts | Staff |
| Overtime | Staff |
| People | Attendance manager |
| Rules and setup | Attendance manager |
| Clock in and out | Everyone |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Attendance manager | `admin` |
| Staff | `member` |
| Shared tablet | `tablet` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Leave | Leave types, balances and requests |
| Overtime | Agreed before and counted after |
| Shift rosters | Plan shifts by week, and let people swap |
| Shared tablet | Clock in with a name and a PIN |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Leave | – |
| Overtime | – |
| Corrections of clock times | – |
| Shift swaps | – |
| Timesheets | – |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Read people from Employee Orbit |

## Records

### People

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Staff number | Text |  |
| Team | Text |  |
| Manager | Record in this app |  |
| Signs in as | Person |  |
| Working week | Record in this app | Empty: the usual one |
| First day | Date |  |
| Last day | Date |  |

### Working weeks

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| The usual one | Yes or no |  |
| Working days \* | Rows |  |

### Holidays

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Day \* | Date |  |

### Clock times

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Day \* | Date |  |
| Person \* | Record in this app |  |
| In \* | Text |  |
| Out | Text |  |
| Note | Text |  |

Filled in by the app: How.

### Corrections

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Person \* | Record in this app |  |
| Day \* | Date |  |
| In \* | Text | For example 09:00 |
| Out \* | Text | For example 09:00 |
| Reason \* | Text |  |

Filled in by the app: What.

Statuses: Waiting → Corrected → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Approve | Waiting | Corrected | The app itself |
| Refuse | Waiting | Refused | The app itself |
| Cancel | Waiting, Corrected | Cancelled | Staff |

### Overtime

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Person \* | Record in this app |  |
| Day \* | Date |  |
| Minutes \* | Number |  |
| Reason \* | Text |  |

Filled in by the app: What.

Statuses: Waiting → Agreed → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Approve | Waiting | Agreed | The app itself |
| Refuse | Waiting | Refused | The app itself |
| Cancel | Waiting, Agreed | Cancelled | Staff |

### Leave types

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Days each year | Quantity | Leave empty for no limit |
| Paid | Yes or no |  |
| Days that can move to the next year | Quantity |  |
| Fewer days in the first year | Yes or no |  |
| Only after this many months | Number |  |
| Ask this many days before | Number |  |
| Needs a document from this many days | Quantity |  |

### Adjustments

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Reason \* | Text |  |
| Person \* | Record in this app |  |
| Leave type \* | Record in this app |  |
| Year \* | Number |  |
| Days (− takes away) \* | Quantity |  |

### Leave

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Person \* | Record in this app |  |
| Leave type \* | Record in this app |  |
| First day \* | Date |  |
| Last day \* | Date |  |
| Part of the day \* | Choice | Whole days, Morning only, Afternoon only |
| Reason | Text |  |

Filled in by the app: What, Days, Needs a document.

Statuses: Waiting → Approved → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Approve | Waiting | Approved | The app itself |
| Refuse | Waiting | Refused | The app itself |
| Cancel | Waiting, Approved | Cancelled | Staff |

### Shifts

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| From \* | Text | For example 09:00 |
| To \* | Text | For example 09:00 |
| Break, minutes | Number |  |

### Rostered shifts

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Day \* | Date |  |
| Person \* | Record in this app |  |
| Shift \* | Record in this app |  |

Filled in by the app: People can see it.

### Swaps

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Shift \* | Record in this app |  |
| Reason | Text |  |

Filled in by the app: What, Person, Day, Taken by.

Statuses: Offered → Waiting → Swapped → Withdrawn

| Action | From | To | Who |
|---|---|---|---|
| Take this shift | Offered | Waiting | Staff |
| Approve | Waiting | Swapped | The app itself |
| Refuse | Waiting | Offered | The app itself |
| Withdraw | Offered, Waiting | Withdrawn | Staff |

### Timesheets

Added by: Attendance manager.

| Field | Kind | Good to know |
|---|---|---|
| Month \* | Text |  |
| Person \* | Record in this app |  |

Statuses: Waiting for approval → Approved → Sent back

| Action | From | To | Who |
|---|---|---|---|
| Send | Sent back | Waiting for approval | The app itself |
| Approve | Waiting for approval | Approved | The app itself |
| Send back | Waiting for approval | Sent back | The app itself |
| Open again | Approved | Sent back | Attendance manager |
