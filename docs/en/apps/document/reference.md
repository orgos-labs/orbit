---
description: "Menus, roles, records and statuses."
---

# Document Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| To do | Everyone |
| Documents | Everyone |
| Policies | Everyone |
| Retention | Document controller |
| Document types | Document controller |
| Departments | Document controller |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Document controller | `admin` |
| Author | `editor` |
| Reader | `viewer` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Policies | People confirm that they have read a policy. Exceptions have a reason and an end. |
| Retention | Keep retired documents for the right time, then ask before they are destroyed |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| A new version of a document | – |
| Destroying a document | – |
| An exception to a policy | – |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind people who have not confirmed yet |

## Records

### Departments

Added by: Document controller.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Code \* | Text |  |

### Document types

Added by: Document controller.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Code \* | Text | Starts every number, for example QP-HR-001 |
| Approved by | Person | Without anyone, the document controllers approve |
| Usual classification \* | Choice | Public, Internal, Confidential |
| Check again | Choice | Every year, Every 2 years, Every 3 years, Every 5 years |
| Years to keep after it is retired | Number | Leave empty to keep forever |
| These are policies: everyone confirms reading them | Yes or no |  |

### Documents

| Field | Kind | Good to know |
|---|---|---|
| Title \* | Text |  |
| Type \* | Record in this app |  |
| Department | Record in this app |  |
| Classification | Choice | Public, Internal, Confidential |
| Owner | Person |  |
| What it covers | Long text |  |
| Labels | Labels |  |

Filled in by the app: Number, State, Version in use, In use since, Check again by, Retired on, Keep until, Who should read it, They confirm that they have read it.

### Versions

Added by: Author.

| Field | Kind | Good to know |
|---|---|---|
| Document \* | Record in this app |  |
| What changed \* | Text |  |
| In use from | Date | Leave empty to start when it is approved |

Filled in by the app: Number, State, Decided by, Decided on, Answer.

### Exceptions

Added by: Reader.

| Field | Kind | Good to know |
|---|---|---|
| Policy \* | Record in this app |  |
| What is allowed \* | Text |  |
| For | Person |  |
| Why \* | Long text |  |
| Until \* | Date |  |

Filled in by the app: State.
