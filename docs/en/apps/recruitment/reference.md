---
description: "Menus, roles, records and statuses."
---

# Recruitment Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Candidates | Everyone |
| Jobs | Everyone |
| Interviews | Everyone |
| Offers | Recruiter |
| Job page and data | Recruiter |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Recruiter | `admin` |
| Interviewer | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Job page | A public page with your open jobs and a form to apply |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Job offers | Can depend on the amount |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Delete candidates' data that is past its time |

## Records

### Jobs

Numbered `JB-…`. Added by: Recruiter.

| Field | Kind | Good to know |
|---|---|---|
| Job \* | Text |  |
| Department | Text |  |
| Where | Text |  |
| Employment \* | Choice | Full time, Part time, Contract, Daily, Internship |
| Pay, as shown to candidates | Text |  |
| How many people \* | Number |  |
| Apply by | Date |  |
| Hiring manager | Person |  |
| About the job | Long text |  |
| Questions for candidates | Rows |  |
| What everyone is scored on | Rows |  |
| Interview questions | Rows |  |

Statuses: Draft → Taking applications → Closed

| Action | From | To | Who |
|---|---|---|---|
| Open for applications | Draft, Closed | Taking applications | Recruiter |
| Stop applications | Taking applications | Closed | Recruiter |

### Candidates

Numbered `CA-…`. Added by: Recruiter.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Job \* | Record in this app |  |
| Email | Text |  |
| Phone | Text |  |
| Where they came from | Text |  |
| What they wrote | Long text |  |
| Agreed to keep data | Date |  |

Filled in by the app: Data deleted on, Reason, Staff record.

Statuses: New → Looked at → Interview → Offer → Hired → Not chosen → Withdrew

| Action | From | To | Who |
|---|---|---|---|
| Worth a closer look | New | Looked at | Recruiter |
| Invite to interview | New, Looked at | Interview | Recruiter |
| Prepare an offer | Looked at, Interview | Offer | Recruiter |
| Hired | Offer | Hired | The app itself |
| Not chosen | New, Looked at, Interview, Offer | Not chosen | Recruiter |
| They withdrew | New, Looked at, Interview, Offer | Withdrew | Recruiter |
| Consider again | Not chosen, Withdrew | Looked at | Recruiter |

### Interviews

Added by: Recruiter.

| Field | Kind | Good to know |
|---|---|---|
| Interview \* | Text |  |
| Candidate \* | Record in this app |  |
| When \* | Text |  |
| Minutes \* | Number |  |
| Where, or a video link | Text |  |

Statuses: Planned → Done → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| It took place | Planned | Done | Interviewer |
| Cancel | Planned | Cancelled | Recruiter |

### Scores

Added by: Interviewer.

| Field | Kind | Good to know |
|---|---|---|
| Should we hire them \* | Choice | Yes, Not sure, No |
| Candidate \* | Record in this app |  |
| Why | Long text |  |

Filled in by the app: By, Marks.

### Offers

Numbered `OF-…`. Added by: Recruiter.

| Field | Kind | Good to know |
|---|---|---|
| Job title \* | Text |  |
| Candidate \* | Record in this app |  |
| Pay \* | Money |  |
| For each \* | Choice | Month, Day, Hour |
| Employment \* | Choice | Full time, Part time, Contract, Daily, Internship |
| First day \* | Date |  |
| Answer by \* | Date |  |
| Terms | Long text |  |

Filled in by the app: Official form, Answer.

Statuses: Draft → Waiting for approval → Approved, to be sent → Sent → Accepted → Declined → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Ask for approval | Draft | Waiting for approval | Recruiter |
| Approve | Waiting for approval | Approved, to be sent | The app itself |
| Send back | Waiting for approval | Draft | The app itself |
| It was sent | Approved, to be sent | Sent | Recruiter |
| They said yes | Sent | Accepted | Recruiter |
| They said no | Sent | Declined | Recruiter |
| Cancel | Draft, Waiting for approval, Approved, to be sent, Sent | Cancelled | Recruiter |
