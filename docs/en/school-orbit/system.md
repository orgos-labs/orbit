---
description: "For the administrator"
---

# Running it safely

## One command to install

It installs what is missing and asks nothing.

1. On the server, run the command shown on the School Orbit page.
2. Open the link it shows, name the school and create the first administrator.

## Updates you approve

Signed by us, backed up first, and undone if something goes wrong.

1. Open **System updates** and read what changes.
2. Choose **Approve installation** and enter a new code from your authenticator.

## Backups that are tested

Every night. Each one is restored as a test.

1. Open **School settings**, **Server**, and tick **Back up every day**. **Back up now** makes one at once.
2. Copy the backups folder to another computer regularly.

## Roles and permissions

Make your own roles. Every page and every change checks them.

1. Open **Roles and permissions**, choose **Add a role** and tick only what that person needs.
2. Give the role to people under **Staff**.

## Authenticator app

Needed for staff at every sign-in.

1. At the first sign-in, scan the code with an authenticator app, and keep the recovery codes.
2. With a new phone, open **My settings** and choose **Move to another phone**.

## Check against robots

Cloudflare Turnstile on every form visitors use, when you turn it on.

1. Open **Server**, **Check against robots**, and enter your free Cloudflare Turnstile keys.
2. Choose **Test and turn on**.

## Encrypted records

Identity numbers, documents, care records, messages, memos and pay slips.

1. It is always on. Keep a copy of the server's .env file somewhere safe: without its key, encrypted records cannot be read.

## Activity log

Who did what and when. It cannot be edited.

1. Open **Activity log**. The newest is at the top.

## Your own address

With a certificate that renews itself, or only inside the school.

1. Point the name to the server at your domain provider.
2. Open **Server** and enter the **Website name** and **Email for the certificate**.

## Room to grow

Add more copies of the website or your own PostgreSQL and storage.

1. In the server's .env file, raise WEB_REPLICAS, or set DATABASE_URL to your own PostgreSQL.
