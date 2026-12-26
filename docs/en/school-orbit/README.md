---
description: "Classes, scores, parents, office papers, admissions and the public website, in Thai and English. It runs on the school's own server, and nobody else has a copy of the data. It is installed on its own and does not need Orbit."
---

# School Orbit

Classes, scores, parents, office papers, admissions and the public website, in Thai and English. It runs on the school's own server, and nobody else has a copy of the data. It is installed on its own and does not need Orbit.

School Orbit is a product of its own. It is not part of Orbit and does not need it.

## All 64 features

### Teaching

For class and subject teachers

| Feature | What it does |
|---|---|
| Attendance | For the whole day, morning assembly or one lesson. Mark everyone present, then change only those who are not. |
| Scores | Units, midterm, final, desired characteristics and reading. Saved as you type. |
| Scores into SGS | A Chrome extension fills in the SGS page. The teacher checks it and saves. |
| Classes and timetables | One timetable for students, teachers and rooms. |
| Students from Excel | Paste the whole list, see what changes, then confirm. |
| Clubs and electives | The whole school chooses at once. Free places update every second, and a club never takes too many. |
| Club attendance and results | Advisers take attendance and give pass or not pass. |
| Calendar and holidays | Holidays are used for leave and room booking too. |
| A new term | Copies classes and moves students up. Old terms stay. |

### Families and care

For parents, students, class teachers and counsellors

| Feature | What it does |
|---|---|
| Parent accounts | A printed slip with a one-time code. Each parent sees only their own children. |
| Student accounts | Their own timetable, attendance, clubs and fees. Slips are printed for a whole class. |
| Attendance for parents | Every day this term, with an alert when a child is absent or late. |
| Leave for a child | Sent with a photo of the medical certificate. Approval marks the attendance. |
| Documents from the school | Ask online, and see when it is ready to collect. |
| Conduct points | Your school's own reasons and points. Families see the reason too. |
| Screening | Normal, at risk or needs help, for a whole class on one page. |
| Home visits and talks | Notes and pictures only the class teacher and counsellors can open. |
| Referral and counselling | Counselling notes open only to counsellors. Every opening is recorded. |
| Deleted on time | Care records are deleted after a student leaves, when the school says so. |

### Office papers and staff

For all staff, heads of group and school leaders

| Feature | What it does |
|---|---|
| Memos | Written, sent up, commented on and decided online. Laid out as a memo with Thai numerals. |
| Signatures | Added by themselves when someone sends or decides. Only the owner can change theirs. |
| Outgoing letters | The next number, with ว for several offices, or one number for each. |
| Orders and notices | Numbered in order, even when many people press at once. |
| Certificates and awards | Paste a list of names, and each gets its own number. |
| Incoming letters | From the school clerk to a group to a person, and back when it is not theirs. |
| Circulars | To everyone, a group or some people, and see who has read it. |
| Leaders today | Who is at school, and who is away. |
| Room booking | Lessons already block their rooms. Two bookings can never overlap. |
| Vehicles | Ask for a trip. Someone gives a vehicle and a driver. |
| Repairs | With a picture. Dangerous ones come first. |
| Staff leave | Counted by government year, without holidays. Yearly summary to print. |
| Personnel records | Academic standing, subjects, decorations and who retires in the next 10 years. |
| Budget | Given, spent and left for each plan. A plan cannot go below zero. |
| Pay slips | A whole month added at once. Only the owner can open one. |

### Admissions and money

For admissions, finance and new families

| Feature | What it does |
|---|---|
| Online applications | With photos of the documents. Families need no account. |
| Checking documents | Accept, refuse, or ask for one document again. |
| Exam numbers and seats | Rooms are filled for you. |
| Ranking and drawing lots | Anyone can check a draw with its code. |
| Results and waiting list | Each family sees its own score, and confirms the place. |
| OBEC rules | Warns about places, waiting lists and exams for young children. |
| Pre-tests | Register, pay, print the card, and see the score and rank. |
| Study plans and prices | A new price never changes what earlier families agreed to. |
| Fees by QR code | Families enter one number, the student number or national ID, and scan. The amount is filled in. |
| Payment slips and receipts | Finance confirms each one. The same slip cannot be used twice. |

### The school's website

For visitors, and whoever looks after the website

| Feature | What it does |
|---|---|
| Your school's look | Name, crest, colours, fonts and page designs. Text always stays readable. |
| Pages you arrange | Drag and resize widgets, separately for phone, tablet and computer. |
| News and albums | Up to 60 pictures each, shown and hidden on the days you choose. |
| Downloads | For everyone, for staff, or for people who signed in. |
| Staff directory | Names, positions and photos. Phone numbers stay inside. |
| Public timetables | By class or room, with or without teachers' names. |
| Questions and complaints | No name needed. A code lets the sender read the answer. |
| Thai and English | Each person picks a language. |
| Large text | Up to 200%, and it follows the phone's own setting. |
| Phone, tablet and computer | Nothing to install. It can be added to the home screen. |

### Running it safely

For the administrator

| Feature | What it does |
|---|---|
| One command to install | It installs what is missing and asks nothing. |
| Updates you approve | Signed by us, backed up first, and undone if something goes wrong. |
| Backups that are tested | Every night. Each one is restored as a test. |
| Roles and permissions | Make your own roles. Every page and every change checks them. |
| Authenticator app | Needed for staff at every sign-in. |
| Check against robots | Cloudflare Turnstile on every form visitors use, when you turn it on. |
| Encrypted records | Identity numbers, documents, care records, messages, memos and pay slips. |
| Activity log | Who did what and when. It cannot be edited. |
| Your own address | With a certificate that renews itself, or only inside the school. |
| Room to grow | Add more copies of the website or your own PostgreSQL and storage. |

## What you need

| What | Details |  |
|---|---|---|
| A server | 64-bit Linux, 2 GB of memory and 10 GB of free disk, with ports 80 and 443 free. An old computer or a rented server both work. | Needed |
| An authenticator app for staff | Such as Google Authenticator, on each person's phone. | Needed |
| A place for copies of backups | Another computer or drive. Backups on the same server are lost with it. | Needed |
| A domain name | To open it from outside the school. Without one it works on the school's own network. | Optional |
| Google Chrome on a computer | Only for sending scores to SGS. | Optional |
| A PromptPay number or bank biller ID | Only for taking fees by QR code. | Optional |
| A free Cloudflare account | Only for the check against robots. | Optional |

The [manual](https://orbit.mawin.dev/school/manual.pdf) shows each workflow with numbered pictures, in Thai.
