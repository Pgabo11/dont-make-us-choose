# Beginner guide

## What you need to do

You have 4 main steps:

1. Create the database
2. Put the database keys into the website
3. Run the site on your computer
4. Deploy it online

## Step 1: Create database

Go to Supabase and create a project.

Then go to:

SQL Editor → New query uPPdn7v34qP1WECy

Paste everything from:

supabase/schema.sql

Click Run.

## Step 2: Get your Supabase keys

Go to:

Project Settings → API

Copy:

* Project URL
* anon public key

Create a file called:

.env.local

Copy the format from:

.env.example

## Step 3: Run locally

Open the project folder in VS Code.

Open Terminal.

Run:

npm install

Then:

npm run dev

Open:

http://localhost:3000

## Step 4: Deploy online

The easiest path is:

* Create GitHub repo
* Upload files
* Go to Vercel
* Import GitHub repo
* Add environment variables
* Click deploy

## Where to edit the site text

Open:

app/page.tsx

Search for the words you want to change.

## Important anti-spam note

This MVP does not block repeated fake signatures. If the petition becomes popular, add CAPTCHA or manual moderation.

