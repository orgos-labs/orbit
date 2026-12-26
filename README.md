<h1 align="center">
  <img src="art/orbit.png" alt="Orbit: all your business apps, on your own server" width="100%">
</h1>

<p align="center">
  <a href="https://orbit.mawin.dev"><b>Website</b></a>
  &nbsp;·&nbsp;
  <a href="#the-apps">The apps</a>
  &nbsp;·&nbsp;
  <a href="#get-it">Get it</a>
  &nbsp;·&nbsp;
  <a href="#help">Help</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/apps-15-2447D8?style=flat-square&labelColor=14172B" alt="apps: 15">
  <img src="https://img.shields.io/badge/runs%20on-your%20own%20server-2447D8?style=flat-square&labelColor=14172B" alt="runs on: your own server">
  <img src="https://img.shields.io/badge/in-English%20and%20Thai-2447D8?style=flat-square&labelColor=14172B" alt="in: English and Thai">
  <img src="https://img.shields.io/badge/price-free-2447D8?style=flat-square&labelColor=14172B" alt="price: free">
</p>

<p align="center">
  One window and one sign-in for the business apps your organisation needs.<br>
  หน้าต่างเดียวและเข้าสู่ระบบครั้งเดียว สำหรับแอปธุรกิจที่องค์กรของคุณต้องใช้
</p>

![The approvals inbox: requests from Invoice Orbit and Workflow Orbit wait in one place](art/approvals.png)

Orbit runs on a server of your own, and people open it in a browser. Turn on the apps you need, one or all fifteen. Each works fully without the others.

## The apps

<table>
  <tr>
    <td width="33%"><a href="https://orbit.mawin.dev/invoice/"><img src="art/invoice.png" alt="Invoice Orbit"></a><br><b>Invoice Orbit</b><br>Quotations, invoices, payments, tax and books</td>
    <td width="33%"><a href="https://orbit.mawin.dev/budget/"><img src="art/budget.png" alt="Budget Orbit"></a><br><b>Budget Orbit</b><br>Budgets and spending checks</td>
    <td width="33%"><a href="https://orbit.mawin.dev/procurement/"><img src="art/procurement.png" alt="Procurement Orbit"></a><br><b>Procurement Orbit</b><br>Purchase requests, orders and suppliers</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://orbit.mawin.dev/contract/"><img src="art/contract.png" alt="Contract Orbit"></a><br><b>Contract Orbit</b><br>Contracts, promises and renewal dates</td>
    <td width="33%"><a href="https://orbit.mawin.dev/workflow/"><img src="art/workflow.png" alt="Workflow Orbit"></a><br><b>Workflow Orbit</b><br>Issues, boards, sprints and your own workflows</td>
    <td width="33%"><a href="https://orbit.mawin.dev/knowledge/"><img src="art/knowledge.png" alt="Knowledge Orbit"></a><br><b>Knowledge Orbit</b><br>Shared pages, guides and meeting notes</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://orbit.mawin.dev/document/"><img src="art/document.png" alt="Document Orbit"></a><br><b>Document Orbit</b><br>Official documents and policies</td>
    <td width="33%"><a href="https://orbit.mawin.dev/employee/"><img src="art/employee.png" alt="Employee Orbit"></a><br><b>Employee Orbit</b><br>Staff records, joining and training</td>
    <td width="33%"><a href="https://orbit.mawin.dev/attendance/"><img src="art/attendance.png" alt="Attendance Orbit"></a><br><b>Attendance Orbit</b><br>Attendance, leave and shifts</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://orbit.mawin.dev/recruitment/"><img src="art/recruitment.png" alt="Recruitment Orbit"></a><br><b>Recruitment Orbit</b><br>Open jobs, candidates and offers</td>
    <td width="33%"><a href="https://orbit.mawin.dev/inventory/"><img src="art/inventory.png" alt="Inventory Orbit"></a><br><b>Inventory Orbit</b><br>Stock, warehouses and counting</td>
    <td width="33%"><a href="https://orbit.mawin.dev/asset/"><img src="art/asset.png" alt="Asset Orbit"></a><br><b>Asset Orbit</b><br>Equipment, vehicles and places</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://orbit.mawin.dev/maintenance/"><img src="art/maintenance.png" alt="Maintenance Orbit"></a><br><b>Maintenance Orbit</b><br>Repairs, regular checks and work orders</td>
    <td width="33%"><a href="https://orbit.mawin.dev/compliance/"><img src="art/compliance.png" alt="Compliance Orbit"></a><br><b>Compliance Orbit</b><br>Incidents, audits, risks and fixes</td>
    <td width="33%"><a href="https://orbit.mawin.dev/analytics/"><img src="art/analytics.png" alt="Analytics Orbit"></a><br><b>Analytics Orbit</b><br>Reports, dashboards and KPIs</td>
  </tr>
</table>

Each app has a page on [the website](https://orbit.mawin.dev), and [step-by-step documentation](docs/en/README.md) ([ภาษาไทย](docs/th/README.md)).

## What comes with it

| | |
|---|---|
| **One sign-in** | People, roles and a second step, for every app |
| **Approvals** | One inbox for every decision, with steps, stand-ins and reminders |
| **Scheduled jobs** | Call a web address or start a task in an app, with retries, history and alerts |
| **Notices** | A bell in Orbit, browser notifications, and email from your own mail account |
| **Links between apps** | Apps tell each other what happened. If one is missing, the rest carry on |
| **Daily copies** | Every app's data, on your own server |

![Scheduled jobs with the last result and the next time of each](art/jobs.png)

The company and the people in these pictures are made up.

## Get it

<!-- get -->
You need a Linux server with [Docker](https://docs.docker.com/engine/install/), 2 GB of memory and a domain name. Then run:

```sh
curl -fsSL https://orbit.mawin.dev/install.sh | sudo sh
```

At the end it shows a setup code. Open the server's address in a browser, enter the code and create the first account. A program for Windows, macOS and Linux comes later.

Orbit downloads its apps from the [releases page](https://github.com/orgos-labs/orbit/releases) of this repository. The source code of the Debian packages in the server image is there too.
<!-- /get -->

## Help

[Open an issue](https://github.com/orgos-labs/orbit/issues) to report a problem or suggest an idea. Describe it in words, and leave out names, numbers and pictures from your real data: everyone can read issues.

Found a security problem? Please do not write about it in an issue. Open one that only asks for a private contact.

## What is here

This repository holds the website, the downloads and the steps that build them. Orbit's code is private.

| Folder | What it holds |
|---|---|
| `site` | The website, in English and Thai |
| `docs` | How to use every app, in English and Thai |
| `art` | The pictures on this page |
| `.github/workflows` | Builds a release from the private code, publishes the server image, and tries the public install on a clean computer |

## Licence

Free to use, at home and at work. Not open source. The [user agreement](LICENSE) says what is allowed.

© 2026 orgos-labs

The fonts, IBM Plex Sans Thai, Mitr and Sarabun, are under the [SIL Open Font License](site/fonts/LICENSE).
