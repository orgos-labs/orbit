---
description: "Menus, roles, records and statuses."
---

# Workflow Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| My work | Everyone |
| Projects | Everyone |
| Plans | Everyone |
| All issues | Everyone |
| Dashboards | Everyone |
| Setup | Administrator |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Administrator | `admin` |
| Member | `member` |
| Viewer | `viewer` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Plans | Timelines, project health, risks and all projects side by side |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| A step in a workflow | – |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Tell project leads what is open and late |

## Records

### Workspaces

Added by: Administrator.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| About | Long text |  |

### Workflows

Added by: Administrator.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Steps \* | Settings |  |

### Custom fields

Added by: Administrator.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Kind \* | Choice | Text, Long text, Number, Date, Choice, Person, Yes or no, Tags |
| Choices | Labels | Only for the Choice kind |

### Issue types

Added by: Administrator.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Size \* | Choice | Initiative, Epic, Task, Subtask |
| Custom fields | Settings | Which custom fields this type shows |

### Projects

Added by: Member.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Short code \* | Text | Starts every issue number, for example WEB-12 |
| About | Long text |  |
| Workspace | Record in this app |  |
| Lead | Person |  |
| Way of working \* | Choice | Sprints (Scrum), Steady flow (Kanban) |
| Workflow | Record in this app |  |
| Only members can see this project | Yes or no |  |
| Automatic sprints | Settings |  |
| Board | Settings |  |

Filled in by the app: Said on, Next automatic sprint.

### Members

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Person \* | Person |  |
| Role \* | Choice | Administrator, Member, Viewer |

### Components

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Name \* | Text |  |
| Takes new issues | Person |  |

### Versions

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Name \* | Text |  |
| Release date | Date |  |
| Released | Yes or no |  |
| Notes | Long text |  |

### Sprints

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Name \* | Text |  |
| Goal | Long text |  |
| Starts | Date |  |
| Ends | Date |  |

Filled in by the app: Phase, Result.

### Decisions

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| What was decided \* | Text |  |
| Day \* | Date |  |
| Who decided | Text |  |
| Why | Long text |  |

### Risks

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| What could go wrong \* | Text |  |
| Chance \* | Choice | Low, Medium, High |
| Impact \* | Choice | Low, Medium, High |
| What we do about it | Long text |  |
| Who watches it | Person |  |

Filled in by the app: Weight.

Statuses: Open → Closed

| Action | From | To | Who |
|---|---|---|---|
| Close | Open | Closed | Everyone who may edit |
| Open again | Closed | Open | Everyone who may edit |

### Issues

| Field | Kind | Good to know |
|---|---|---|
| Title \* | Text |  |
| Description | Long text |  |

### Dependencies

| Field | Kind | Good to know |
|---|---|---|
| Issue \* | Record in this app |  |
| How \* | Choice | blocks, relates to, duplicates |
| Other issue \* | Record in this app |  |

### Work logs

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Day \* | Date |  |
| Minutes \* | Number |  |
| What was done | Text |  |

Filled in by the app: Person.

### Automations

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Name \* | Text |  |
| Turned on | Yes or no |  |
| When \* | Settings |  |
| Only if | Settings |  |
| Then \* | Settings |  |

Filled in by the app: Last run.

### Templates

Added by: Administrator.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| About | Text |  |
| Setup \* | Settings |  |

### Dashboards

Added by: Viewer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Everyone can see it | Yes or no |  |
| Cards | Settings |  |

### Code repositories

Found inside another record. 

| Field | Kind | Good to know |
|---|---|---|
| Project \* | Record in this app |  |
| Service \* | Choice | GitHub, GitLab |
| Address | Text |  |
| Repository \* | Text |  |
| When a request opens, move to | Text |  |
| When it merges, move to | Text |  |

Filled in by the app: Last checked, Problem.
