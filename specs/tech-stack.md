# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript, strict mode | Types help keep the booking and menu data consistent. |
| Framework | React Native with Expo | One app can run on Android and iPhone, with a web preview. |
| Navigation | Expo Router file-based routes with tabs | Keeps Home, Menu and My bookings available throughout the guest flow. |
| Data | Local mock menu and six mock tables in TypeScript | The MVP has no server or restaurant data feed. |
| Saving bookings | Expo FileSystem on iOS and Android; browser localStorage on web | Bookings survive an app restart without creating an account. |
| Styling | React Native StyleSheet | Large tap targets, readable type, warm paper and herb green palette. |
| Images | Remote Unsplash image URLs | Gives the prototype food photography without adding an image library. |

## Data model
- `Customer`: name and phone; one customer can have many bookings.
- `Table`: number and seats; a table can serve many bookings at different times and must fit the party size.
- `Booking`: id, confirmation number, date, time, guests, table, status and customer contact. Status is `requested`, `confirmed` or `cancelled`.
- `PreOrder`: represented by the booking's list of order items; a booking has zero or one pre-order.
- `OrderItem`: menu item id and quantity; total is the sum of item price times quantity.
- `MenuItem`: id, name, category, price in UZS, preparation minutes, description and image URL.
- The kitchen start time is the booking time minus the longest preparation time in its order.

## Running the app
1. Install Node.js 22.13 or later.
2. Run `npm install` in this folder.
3. Run `npx expo start`; scan the QR code in Expo Go or press `w` for web preview.
4. Run `npm run typecheck` for the required TypeScript check.

## What we are not using
- No backend, hosted database, payment library, authentication, analytics or server notifications.
- No component framework; screens use React Native components and StyleSheet.
