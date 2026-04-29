# Speckno Demo

Static demo website/app for pitching an AI-powered intake assistant and lightweight CRM to local automotive detailing businesses around Reading, PA.

## What This Demo Shows

- A customer-facing "Need a detail?" intake assistant.
- Vehicle type, service, condition, timing, and mobile/drop-off selection.
- Optional year, make, and model capture so shops can quote and prep more accurately.
- Demo-only vehicle photo upload with browser preview.
- Live estimated price ranges, not guaranteed quotes.
- Add-on recommendations for common phrases like dog hair, smoke, spills, scratches, and swirl marks.
- Browser-only lead storage using `localStorage`.
- Owner dashboard with new leads, high-value jobs, mobile jobs, pending quotes, booked jobs, completed jobs, and estimated revenue pipeline.
- Owner cockpit with daily follow-up tasks, quote reply drafts, add-on opportunity flags, and a monthly reporting snapshot.
- Business tools for calendar capacity, lead source ROI, recurring reminders, damage checks, crew tasks, weather rescheduling, review tracking, profit estimates, and fleet accounts.
- Sample demo data for a realistic sales conversation.
- English/Spanish toggle.

## Pitch Positioning

Local detailers miss opportunities when calls go unanswered, quote details arrive in scattered texts, and customers do not send photos until late in the process. This demo turns that into a simple system:

1. A missed-call text-back or website/social link sends customers to the intake.
2. Customers submit vehicle type, services, condition notes, timing, location, and photos.
3. The shop sees a quote-ready lead in the dashboard.
4. High-value jobs like ceramic coating, paint correction, fleet work, and full details are flagged automatically.
5. Later upgrades can add SMS follow-up, route planning, Google Business review requests, monthly reporting, deposits, and CRM integrations.

## Suggested Pilot Pricing

- Setup: `$499`
- Maintenance: `$149/month`
- SMS follow-up and monthly reporting: `$249/month`
- Higher tier: custom pricing for mobile-detailing route optimization, fleet workflows, payment links, or CRM integrations.

## Local Development

This is a plain static site. No build step is required.

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

## Deploy To GitHub Pages

1. Create a new GitHub repository.
2. Add these files to the repo root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
   - `OUTREACH_PACKET.md`
3. Commit and push to the `main` branch.
4. In GitHub, go to `Settings > Pages`.
5. Set source to `Deploy from a branch`.
6. Choose branch `main` and folder `/root`.
7. Save. GitHub will publish the static demo URL.

## Notes

- This demo does not send data to a server.
- Uploaded photo previews are converted to browser data URLs and saved only in localStorage.
- Pricing logic is intentionally simple and should be tuned with each shop owner.
- Real SMS, CRM, payment, review, and weather scheduling features would require production integrations.
