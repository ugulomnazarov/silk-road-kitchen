# Silk Road Kitchen

A mobile booking and pre-order prototype for the Tashkent family restaurant in the Lab 13 brief.

## Start

```sh
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` for a browser preview. Run `npm run typecheck` for the TypeScript check.

## Main flow

1. Browse Home and Menu; tap a dish to see details.
2. Tap Book a table, choose a date, time and party size, then add a name and phone number.
3. Choose dish quantities and confirm at least two hours before the booking.
4. View or cancel the saved reservation in My bookings.

The menu, table capacity and availability are local demo data. Bookings are stored on the current device with Expo FileSystem (or browser localStorage in the web preview). Images load from Unsplash when the device has internet access. There is no shared live availability between devices.

## Project design

See `docs/wireframes/wireframes.md`, `docs/uml/` and the feature specs under `specs/`. Digital wireframes and diagrams were created because the archive did not include photos of hand-drawn designs.
