---
description: "Menus, roles, records and statuses."
---

# Compliance Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Incidents | Everyone |
| Fixes | Everyone |
| Audits and checks | Handles cases |
| Risks | Handles cases |
| Duties | Handles cases |
| Checklists | Compliance manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Compliance manager | `admin` |
| Handles cases | `officer` |
| Reports incidents | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Audits and checks | Audits, and checks of products, places and suppliers |
| Risks | Score risks, choose what to do, and review on time |
| Duties | Laws, standards and promises, with who looks after each |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind about fixes, checks and reviews that are due |

## Records

### Incidents

Numbered `IN-…`. Added by: Reports incidents.

| Field | Kind | Good to know |
|---|---|---|
| What happened \* | Text |  |
| Kind \* | Choice | Accident or injury, Nearly an accident, Quality problem, Complaint, Data or privacy, Behaviour at work, Environment, Other |
| How serious \* | Choice | Small, Medium, Serious, Critical |
| When \* | Date |  |
| Where | Text |  |
| Tell us what you saw | Long text |  |
| Only for the people handling it | Yes or no |  |

Filled in by the app: Led by, Outcome.

Statuses: Reported → Being looked into → Being fixed → Closed

| Action | From | To | Who |
|---|---|---|---|
| Look into it | Reported | Being looked into | Handles cases |
| Cause found | Being looked into | Being fixed | Reports incidents |
| Close | Being looked into, Being fixed | Closed | Reports incidents |
| Open again | Closed | Being looked into | Handles cases |

### Investigations

Added by: Compliance manager.

| Field | Kind | Good to know |
|---|---|---|
| People involved | Rows |  |
| Why did it happen? | Rows |  |
| The real cause | Long text |  |

Filled in by the app: Case.

### Timeline

Added by: Reports incidents.

| Field | Kind | Good to know |
|---|---|---|
| What \* | Text |  |
| When \* | Text |  |

### Checklists

Added by: Compliance manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Questions \* | Rows |  |

### Audits and checks

Numbered `AU-…`. Added by: Handles cases.

| Field | Kind | Good to know |
|---|---|---|
| What is checked \* | Text |  |
| Kind \* | Choice | Audit, Product, Place, Supplier |
| Day \* | Date |  |
| Done by | Person |  |
| Checklist | Record in this app |  |
| Scope | Long text |  |

Filled in by the app: Result, Summary.

Statuses: Planned → Under way → Being followed up → Closed

| Action | From | To | Who |
|---|---|---|---|
| Start | Planned | Under way | Handles cases |
| Finish and report | Under way | Being followed up | Handles cases |
| Close | Being followed up | Closed | Handles cases |

### Findings

Added by: Handles cases.

| Field | Kind | Good to know |
|---|---|---|
| What was found \* | Text |  |
| How serious \* | Choice | Major, Minor, Could be better |

### Risks

Numbered `RK-…`. Added by: Handles cases.

| Field | Kind | Good to know |
|---|---|---|
| What could go wrong \* | Text |  |
| Area | Text |  |
| How likely \* | Choice | 1 Hardly ever, 2 Seldom, 3 Sometimes, 4 Often, 5 Almost certain |
| How bad \* | Choice | 1 Tiny, 2 Small, 3 Noticeable, 4 Large, 5 Disaster |
| What we do about it \* | Choice | Make it smaller, Stop doing it, Insure or share it, Accept it |
| What keeps it in check | Long text |  |
| Looked after by | Person |  |
| Look at it again on | Date |  |
| Then every (months) | Number |  |

Filled in by the app: Score.

### Duties

Added by: Handles cases.

| Field | Kind | Good to know |
|---|---|---|
| What we must do \* | Text |  |
| It comes from \* | Choice | A law, A standard, A promise |
| Which one | Text |  |
| How we do it | Long text |  |
| Do we meet it \* | Choice | Yes, Partly, No, Not checked yet |
| Looked after by | Person |  |
| Look at it again on | Date |  |
| Then every (months) | Number |  |

### Fixes

Numbered `FX-…`. Added by: Reports incidents.

| Field | Kind | Good to know |
|---|---|---|
| What will be done \* | Text |  |
| Why this helps \* | Text |  |
| Owner \* | Person |  |
| Due \* | Date |  |
| Check that it worked after (days) \* | Number |  |
| Incident | Record in this app |  |
| Finding | Record in this app |  |
| Risk | Record in this app |  |
| Duty | Record in this app |  |

Filled in by the app: What was done, Done on, Check again on, How we know it worked, In Workflow Orbit, Procedure that changed.

Statuses: To do → Done, to be proved → It worked → Dropped

| Action | From | To | Who |
|---|---|---|---|
| It is done | To do | Done, to be proved | Reports incidents |
| It worked | Done, to be proved | It worked | Reports incidents |
| It did not work | Done, to be proved | To do | Reports incidents |
| Drop it | To do | Dropped | Handles cases |
