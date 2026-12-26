---
description: "Menus, roles, records and statuses."
---

# Employee Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| People | Everyone |
| Organisation chart | Everyone |
| Training | Everyone |
| Departments | HR officer |
| Jobs | HR officer |
| Courses and certificates | HR officer |
| Checklists | HR officer |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| HR manager, sees pay | `admin` |
| HR officer | `officer` |
| Staff | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Joining and leaving | Checklists that start by themselves when someone joins or leaves |
| Papers and dates | Work permits, probation, contracts and licences, with reminders |
| Training | Courses, certificates, and what is still missing for each job |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind about dates that run out |

## Records

### Departments

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Part of | Record in this app |  |
| Head | Record in this app |  |

### Jobs

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| What the job is | Long text |  |
| Training this job needs | Rows |  |

### People

Numbered `EM-…`. Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Nickname | Text |  |
| Job | Record in this app |  |
| Department | Record in this app |  |
| Manager | Record in this app |  |
| Employment \* | Choice | Full time, Part time, Contract, Daily, Intern |
| First day \* | Date |  |
| Work email | Text |  |
| Phone | Text |  |
| Place of work | Text |  |
| Signs in as | Person | So that they see their own record |

Filled in by the app: Last day.

Statuses: Working here → Leaving → Left

| Action | From | To | Who |
|---|---|---|---|
| They are leaving | Working here | Leaving | HR officer |
| They are staying | Leaving | Working here | HR officer |
| They have left | Leaving | Left | HR officer |
| They are back | Left | Working here | HR officer |

### Private details

Added by: HR manager, sees pay.

| Field | Kind | Good to know |
|---|---|---|
| Pay | Money |  |
| For each \* | Choice | Month, Day, Hour |
| Bank | Text |  |
| Account number | Text |  |
| National ID or passport | Text |  |
| Date of birth | Date |  |
| Home address | Long text |  |
| Who to call in an emergency | Text |  |

### Job history

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Day \* | Date |  |
| What changed \* | Text |  |
| Reason | Text |  |

### Papers and dates

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| What \* | Text |  |
| Kind \* | Choice | Probation, Contract, Work permit, Visa, Licence, Other |
| Number | Text |  |
| Ends | Date |  |
| Remind this many days before | Number |  |
| Dealt with | Yes or no |  |

### Checklists

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Starts when someone \* | Choice | Joins, Leaves |
| Only for this department | Record in this app |  |
| Steps \* | Rows |  |

### Steps

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| What \* | Text |  |
| Due | Date |  |
| Who | Person |  |

Filled in by the app: Done by.

Statuses: To do → Done

| Action | From | To | Who |
|---|---|---|---|
| Done | To do | Done | Staff |
| Not done yet | Done | To do | Staff |

### Courses and certificates

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Kind \* | Choice | Course, Certificate |
| Valid for (months) | Number | Leave empty when it never runs out |
| About | Long text |  |

### Training records

Added by: HR officer.

| Field | Kind | Good to know |
|---|---|---|
| Course or certificate \* | Record in this app |  |
| Finished on \* | Date |  |
| Valid until | Date | Worked out from the course when left empty |
| Result | Text |  |

Filled in by the app: Course.
