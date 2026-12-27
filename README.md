# Spandan Clinic Website

Static Phase 1 website for Spandan Clinic.

## Development status

The homepage links to nine illustrated treatment guides and both doctor profiles. English, Marathi and Hindi share the same pages. Source text is the lookup key in js/translations.js. Keep navigation and mobile contact links consistent across the 11 HTML files.

The booking form has seven steps. Patients select a doctor, enter contact details, choose the consultation type, request a time in IST, review their details, pay by UPI and open a WhatsApp draft. They attach the screenshot manually. Staff check receipt and availability before confirming. For Zoom consultations the doctor sends the meeting link.

See [website requirements](docs/spandan_clinic_website_requirements.md) for the full scope.

## Run locally

Open `index.html` directly in a browser or serve the project with a local static server.

## Launch requirements

Before publishing, confirm the clinic logo, doctor photograph, qualifications, registration details, exact address, opening hours, treatments, consultation fees, online consultation method, payment details and privacy policy information.

Confirm permission to publish named patient stories and complete the privacy, cancellation and refund policies. Add directions only after confirming the map pin.

## Booking payments

The current QR is assets/images/QR/QR-CODE.jpeg. Update paymentConfig in js/appointment.js and any displayed fees and translations together. Use a QR compatible with both fees. Verify both flows before launch. The clinic must check actual receipt before the doctor confirms.
