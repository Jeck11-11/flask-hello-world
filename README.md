# Cyrisk Security Office Hours Website

Production-ready Flask + React + Tailwind marketing site for weekly Cyrisk Security Office Hours.

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

## Stack
- Flask backend with placeholder API endpoints
- React 18 (CDN) frontend component app
- Tailwind CSS (CDN)

## Placeholder integrations
Set constants in `app.py`:
- `CRM_WEBHOOK_URL`
- `EMAIL_WEBHOOK_URL`
- `CALENDAR_BOOKING_URL`

## Deliverables included
- Landing page with required conversion sections
- Registration form with required fields
- Standalone question intake form
- Topic library (first 6 sessions)
- Checklist lead magnet section
- IT Risk Triage CTA section
- FAQ section
- Follow-up/content/CRM/analytics implementation notes in-page

## Deployment
- Deploy as a standard Flask app on Render, Railway, Heroku, or any WSGI-compatible host.
- Use `gunicorn app:app` in production.
- Add real webhook handlers + analytics provider (GA4/PostHog/Segment).

