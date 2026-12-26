---
description: "Menus, roles, records and statuses."
---

# Analytics Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Dashboards | Everyone |
| Charts | Everyone |
| Reports | Everyone |
| KPIs | Everyone |
| Alerts | Makes charts and reports |
| Your own data | Makes charts and reports |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Analytics manager | `admin` |
| Makes charts and reports | `member` |
| Looks at dashboards | `viewer` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| KPIs | Give a figure an owner, a target and a regular check |
| Reports | Lists with groups and totals, prepared on time |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Prepare reports, check alerts and KPIs |

## Records

### Files

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Everyone may see it | Yes or no |  |

Filled in by the app: Rows.

### Charts

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| What it tells you | Text |  |
| Everyone may see it | Yes or no |  |

### Dashboards

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| For which team | Text |  |
| Everyone may see it | Yes or no |  |

### Alerts

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Figure \* | Record in this app |  |
| Tell people when it is \* | Choice | Above, Below |
| This limit \* | Text | As you read it on the chart, for example 50000 |
| Running | Yes or no |  |

Filled in by the app: Crossed now.

### Reports

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Everyone may see it | Yes or no |  |
| Prepare it \* | Choice | Only when asked, Every day, Every Monday, On the 1st of the month |

Filled in by the app: Next on.

### Past copies

Added by: Analytics manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Report \* | Record in this app |  |
| Made by | Person |  |
| Day | Date |  |

### KPIs

Added by: Makes charts and reports.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Figure \* | Record in this app |  |
| Owner \* | Person |  |
| Target \* | Text | As you read it on the chart |
| Good is \* | Choice | More, Less |
| Check it every (months) \* | Number |  |
| Everyone may see it | Yes or no |  |

Filled in by the app: Next check.

### Readings

Added by: Analytics manager.

| Field | Kind | Good to know |
|---|---|---|
| What the owner says | Text |  |
| KPI \* | Record in this app | Fixed after the first status |
| Day \* | Date | Fixed after the first status |

Filled in by the app: Value.
