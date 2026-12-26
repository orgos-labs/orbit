---
description: "Menus, roles, records and statuses."
---

# Asset Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Assets | Everyone |
| Bookings | Everyone |
| Vehicles | Everyone |
| Places and rooms | Everyone |
| Value | Asset manager |
| Kinds | Asset manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Asset manager | `admin` |
| Hands things out | `keeper` |
| Staff | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Vehicles | Trips, fuel, drivers and mileage |
| Bookings | Book shared rooms, cars and equipment |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Disposals | Can depend on the amount |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind about warranty, tax and insurance dates |

## Records

### Kinds

Added by: Asset manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Used for (months) | Number | Used to work out the value. 60 months is five years. |
| These are vehicles | Yes or no |  |

### Places and rooms

Added by: Asset manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Inside | Record in this app |  |
| Address or floor | Text |  |
| Can be booked | Yes or no |  |
| Seats | Number |  |
| Good to know | Long text |  |

### Assets

Numbered `AS-…`. Added by: Hands things out.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Kind \* | Record in this app |  |
| Serial number | Text |  |
| Kept at | Record in this app |  |
| Condition \* | Choice | Good, Worn, Broken |
| Licence plate | Text |  |
| Kilometres | Number |  |
| Can be booked | Yes or no |  |
| Warranty until | Date |  |
| Tax, insurance and inspections | Rows |  |
| Notes | Long text |  |
| Bought from | Text |  |
| Bought on | Date |  |
| Price before VAT | Money |  |
| Used for (months) | Number | Empty: as set for its kind |
| Worth at the end | Money |  |

Filled in by the app: Held by, Held by (name).

Statuses: Ready → Handed out → In repair → Gone

| Action | From | To | Who |
|---|---|---|---|
| Hand out | Ready | Handed out | The app itself |
| Return | Handed out | Ready | The app itself |
| Send for repair | Ready | In repair | Hands things out |
| Back from repair | In repair | Ready | Hands things out |
| Dispose | Ready, Handed out, In repair | Gone | The app itself |

### Handovers

Added by: Asset manager.

| Field | Kind | Good to know |
|---|---|---|
| Asset \* | Record in this app |  |
| Who \* | Text |  |
| Person | Person |  |
| Handed out \* | Date |  |
| Condition then | Choice | Good, Worn, Broken |
| Back by | Date |  |
| Returned | Date |  |
| Condition on return | Choice | Good, Worn, Broken |
| Note | Text |  |

### Disposals

Numbered `DS-…`. Added by: Hands things out.

| Field | Kind | Good to know |
|---|---|---|
| Asset \* | Record in this app |  |
| What happened \* | Choice | Sold, Thrown away, Lost or stolen, Given away |
| Money received | Money |  |
| Day \* | Date |  |
| Reason \* | Text |  |

Filled in by the app: Worth on that day, Answer.

Statuses: Waiting for approval → Done → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Approve | Waiting for approval | Done | The app itself |
| Refuse | Waiting for approval | Refused | The app itself |
| Cancel | Waiting for approval | Cancelled | Hands things out |

### Trips

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Vehicle \* | Record in this app |  |
| Where to, and why \* | Text |  |
| Driver \* | Person |  |
| Day \* | Date |  |
| Kilometres at the start \* | Number |  |
| Kilometres at the end \* | Number |  |

Filled in by the app: Distance.

### Fuel

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| Vehicle \* | Record in this app |  |
| Where \* | Text |  |
| Day \* | Date |  |
| Litres \* | Quantity |  |
| Cost \* | Money |  |
| Kilometres | Number |  |

### Bookings

Added by: Staff.

| Field | Kind | Good to know |
|---|---|---|
| What for \* | Text |  |
| Room or place | Record in this app |  |
| Car or equipment | Record in this app |  |
| From \* | Text |  |
| To \* | Text |  |
