---
description: "Menus, roles, records and statuses."
---

# Procurement Orbit reference

Made from the app itself, so it matches what you see. \* means it must be filled in.

## Menu

What you see depends on your role.

| Page | Who |
|---|---|
| Overview | Everyone |
| Requests | Everyone |
| Orders | Buyer |
| Suppliers | Buyer |
| Spending | Buyer |
| Categories | Buying manager |
| Teams | Buying manager |

## Roles

Each role may do everything the ones below it may.

| Role | Code |
|---|---|
| Buying manager | `admin` |
| Buyer | `buyer` |
| Requester | `member` |

## Parts you can turn off

An administrator does this under **Parts of this app**. Nothing is deleted.

| Part | What it holds |
|---|---|
| Quotes | Put supplier quotes side by side and record why one won |
| Supplier scores | Rate quality, price and delivery after an order arrives |
| Supplier approval | New suppliers are approved before the first order |

## Approvals

Choose who decides in Orbit, under **Approvals** and **Who decides**.

| What needs a decision | Amount |
|---|---|
| Purchase requests | Can depend on the amount |
| Orders above what was approved | Can depend on the amount |
| New suppliers | – |

## Work that starts by itself

See and change the time in Orbit, under **Scheduled jobs**.

| Task |
|---|
| Remind buyers of late deliveries and expiring papers |

## Records

### Categories

Added by: Buying manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Teams

Added by: Buying manager.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |

### Suppliers

Added by: Buyer.

| Field | Kind | Good to know |
|---|---|---|
| Name \* | Text |  |
| Tax ID | Text |  |
| What they supply | Labels |  |
| Contact person | Text |  |
| Phone | Text |  |
| Email | Text |  |
| Address | Long text |  |
| Days to pay | Number |  |
| Papers | Rows |  |

Filled in by the app: Score out of 100.

Statuses: New → Waiting for approval → Approved → Do not use

| Action | From | To | Who |
|---|---|---|---|
| Send for approval | New | Waiting for approval | Everyone who may edit |
| Approve | Waiting for approval | Approved | The app itself |
| Refuse | Waiting for approval | New | The app itself |
| Stop using | New, Approved | Do not use | Buying manager |
| Use again | Do not use | New | Buying manager |

### Requests

Numbered `PR-…`. Added by: Requester.

| Field | Kind | Good to know |
|---|---|---|
| What is it for \* | Text |  |
| Items \* | Rows |  |
| Why it is needed | Long text |  |
| Category | Record in this app |  |
| Team | Record in this app |  |
| Needed by | Date |  |

Filled in by the app: Expected total, Answer, Why this quote.

Statuses: Draft → Waiting for approval → Approved → Ordered → Refused → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Send for approval | Draft | Waiting for approval | Requester |
| Approve | Waiting for approval | Approved | The app itself |
| Refuse | Waiting for approval | Refused | The app itself |
| Ordered | Approved | Ordered | The app itself |
| Order cancelled | Ordered | Approved | The app itself |
| Change and ask again | Refused | Draft | Requester |
| Cancel | Draft, Waiting for approval, Approved | Cancelled | Requester |

### Quotes

Added by: Buyer.

| Field | Kind | Good to know |
|---|---|---|
| Request \* | Record in this app |  |
| Supplier \* | Record in this app |  |
| Their number | Text |  |
| VAT \* | Choice | 7% added, Included in the prices, No VAT |
| Days to deliver | Number |  |
| Valid until | Date |  |
| Notes | Long text |  |

Filled in by the app: Total.

### Orders

Numbered `PO-…`. Added by: Buyer.

| Field | Kind | Good to know |
|---|---|---|
| What is it for \* | Text |  |
| Supplier \* | Record in this app |  |
| Items \* | Rows |  |
| VAT \* | Choice | 7% added, Included in the prices, No VAT |
| Deliver by | Date |  |
| Deliver to | Long text |  |
| Terms | Long text |  |
| Category | Record in this app |  |
| Team | Record in this app |  |

Filled in by the app: Request, Before VAT, Total, Ordered on, Bill.

Statuses: Draft → Waiting for approval → Ordered → Partly here → All here → Closed short → Cancelled

| Action | From | To | Who |
|---|---|---|---|
| Place the order | Draft | Ordered | Buyer |
| Ask for approval | Draft | Waiting for approval | Buyer |
| Approve | Waiting for approval | Ordered | The app itself |
| Refuse | Waiting for approval | Draft | The app itself |
| Part arrived | Ordered, Partly here, All here | Partly here | The app itself |
| All arrived | Ordered, Partly here | All here | The app itself |
| Nothing here | Partly here, All here | Ordered | The app itself |
| Close without the rest | Partly here | Closed short | Buyer |
| Cancel | Draft, Waiting for approval, Ordered | Cancelled | Buyer |

### Deliveries

Numbered `GR-…`. Found inside another record. Added by: Buyer.

| Field | Kind | Good to know |
|---|---|---|
| Day \* | Date |  |
| Their delivery note | Text |  |
| What arrived \* | Rows |  |

### Scores

Found inside another record. Added by: Buyer.

| Field | Kind | Good to know |
|---|---|---|
| Quality \* | Choice | 1 Poor, 2 Weak, 3 Fair, 4 Good, 5 Excellent |
| Price \* | Choice | 1 Poor, 2 Weak, 3 Fair, 4 Good, 5 Excellent |
| Delivery \* | Choice | 1 Poor, 2 Weak, 3 Fair, 4 Good, 5 Excellent |
| Notes | Text |  |
