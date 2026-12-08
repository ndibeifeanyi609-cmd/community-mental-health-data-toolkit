# Prototype Validation Plan

## Purpose

This plan defines checks for the initial static, mobile-first toolkit prototype. It does not claim that testing has already been completed.

## Current validation status

- Source files have been added to the repository.
- Automated build validation is configured through GitHub Actions.
- A successful workflow run is required before the prototype can be described as build-verified.
- Real-device and assistive-technology testing remain outstanding.

## 1. Build and code checks

- Install dependencies using the package manifest.
- Run the TypeScript type-check command.
- Run the Vite production build.
- Review GitHub Actions output and resolve any failures.

## 2. Functional checks

- Homepage loads without runtime errors.
- Primary call to action opens Privacy and Consent.
- Each of the five module cards opens the correct content.
- Header navigation opens the intended sections.
- Back-to-toolkit control returns to the homepage.
- Mobile navigation opens and closes and exposes its expanded state.
- About section accurately describes the project's concept-stage status and unconfirmed host status.

## 3. Responsive checks

Review at narrow mobile widths, larger phones, tablets and desktop widths.

Check for:
- horizontal overflow;
- clipped text or controls;
- readable font sizes and line lengths;
- usable spacing and touch targets;
- navigation that remains accessible.

## 4. Accessibility checks

- Use headings in a logical order.
- Confirm all interactive controls have accessible names.
- Check keyboard-only navigation and visible focus.
- Check screen-reader announcements and landmarks.
- Verify text and control contrast.
- Respect reduced-motion preferences.
- Confirm that icons are decorative when adjacent text already communicates the same meaning.

Target: WCAG 2.2 AA, subject to manual assessment.

## 5. Privacy and content checks

- Confirm no form requests personal or health information.
- Confirm no account, database or patient-record integration exists.
- Confirm no analytics or advertising scripts are introduced.
- Confirm examples are fictional and do not identify real people.
- Confirm limitations and project status are clearly displayed.
- Review educational claims and add authoritative sources before treating content as final guidance.

## 6. Security checks

- Review dependencies and known vulnerabilities.
- Do not commit credentials, tokens or secrets.
- Review any future external links, embeds or data flows.
- Reassess privacy and security before adding backend services or interactive data processing.

## 7. Evidence to retain

For each test cycle, record:
- date and commit;
- environment and browser/device;
- test performed;
- pass/fail result;
- issue and resolution;
- reviewer.

## Release boundary

A passing automated build is not equivalent to accessibility, security, legal or community validation. Do not deploy or describe the prototype as community-validated until the relevant reviews have actually occurred.
