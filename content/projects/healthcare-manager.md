---
title: Healthcare Appointment & Follow-up Manager
tagline: Clinic booking that can't double-book, with AI that handles the paperwork and never blocks the visit.
year: 2026
featured: true
order: 2
status: Active
stack: [Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, React, TypeScript, Vite, Docker, GitHub Actions]
tags: [Python, Backend, AI/ML, React, Healthcare]
github: https://github.com/SakthiQ/Healthcare-Appointment-Follow-up-Manager
highlights:
  - When 100 patients raced for one slot in a local load test, exactly one got it
  - Bookings still work when the AI, email or calendar service is down
  - 284 backend and 122 frontend tests, plus a separate check against real PostgreSQL
---

## The problem
Appointment systems break when many patients want the same slot at once. Two requests both check, both see a free slot, and both book it. The other weak point is everything around the booking: if the email or calendar service is down, a booking shouldn't fail because of it.

## What I built
An open-source clinic platform with separate portals for patients, doctors and admins.

- **Patients** search for a doctor, hold a slot for 10 minutes while they book, describe symptoms before the visit and read a plain-language summary afterwards.
- **Doctors** see a short AI pre-visit summary, then record the consultation and prescription.
- **Admins** manage doctors, working hours and leave, invite staff, and review an audit log.

## How it prevents double booking
The database has the final say, not the application code.

- A **PostgreSQL exclusion constraint** rejects any two overlapping active appointments for the same doctor, whatever their start times.
- A **partial unique index** allows only one active hold per slot.
- Releasing the hold and inserting the appointment happen in **one transaction**. If the insert loses the race, everything rolls back and the patient keeps their hold.

The first version had only a unique index on start time, which misses appointments that overlap but start at different times. The exclusion constraint closes that gap.

## When other services fail
Email and calendar jobs are saved with the booking and sent by a background worker, which retries failures a limited number of times. AI answers must match a strict format before anyone sees them. If the AI fails, the visit carries on without it.

## Results
- One process served **600 signed-in users browsing at once** at 266 requests a second in a local load test, with 95% of responses under 51 ms.
- **284 backend and 122 frontend tests** pass. A separate script proves the booking guarantees against a real PostgreSQL server on every push.

## What isn't proven yet
The live AI, email and Google Calendar connections haven't been tested against real accounts. The tests and demo mode use offline stand-ins.
