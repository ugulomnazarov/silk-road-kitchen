# Screen wireframes

These low-fidelity layouts follow the requested screens in Lab 13. The mobile tab bar appears on the main Home, Menu and My bookings screens.

## Home

```text
┌────────────────────────────┐
│ SRK                    OPEN│
│ ┌────────────────────────┐ │
│ │       FOOD PHOTO       │ │
│ │ THE TASTE OF UZBEKISTAN│ │
│ │ Gather around          │ │
│ │ something good.        │ │
│ └────────────────────────┘ │
│ [       Book a table      ]│
│ [     Explore the menu    ]│
│ COME IN, WE'RE HERE        │
│ Every day, 11:00–23:00     │
├────────────────────────────┤
│     Home   Menu   Bookings │
└────────────────────────────┘
```

## Menu and dish details

```text
┌────────────────────────────┐       ┌────────────────────────────┐
│ FROM OUR KITCHEN           │       │ ← BACK TO MENU             │
│ Made with care.            │  tap  │       LARGE FOOD PHOTO     │
│ [All][Plov][Salads][Soups] ├─────▶│ Plov · 60 min              │
│ ┌────────────────────────┐ │       │ Samarkand plov             │
│ │       DISH PHOTO       │ │       │ 68,000 UZS                 │
│ │ Samarkand plov         │ │       │ Description                │
│ │ 68,000 UZS             │ │       │ [ Book & pre-order       ] │
│ └────────────────────────┘ │       └────────────────────────────┘
│ ┌────────────────────────┐ │
│ │       DISH PHOTO       │ │
├────────────────────────────┤
│     Home   Menu   Bookings │
└────────────────────────────┘
```

## Book a table and pre-order

```text
┌────────────────────────────┐       ┌────────────────────────────┐
│ Find your table.           │       │ What sounds good?          │
│ [Fri 20] [Sat 21] [Sun 22] │       │ Fri, Dec 25 · 7:00 · 4 ppl │
│ [6:00] [6:30] [7:00] [7:30]│       │ Samarkand plov 68,000 [-1+]│
│ Guests [−] 4 [+]           │       │ Achichuk salad 24,000 [-1+]│
│ ✓ Table available          │       │ Garden greens 28,000 [-2+]│
│ Name ____________________  │       │ Total             144,000 │
│ Phone ___________________  │       │ [ Confirm table & dishes ]│
│ [ Choose your dishes     ] │       └────────────────────────────┘
└────────────────────────────┘
```

If the selected table/time is occupied, the availability card offers other times or asks the guest to choose another date.

## Booking confirmation and My bookings

```text
┌────────────────────────────┐       ┌────────────────────────────┐
│ ✓                          │       │ YOUR PLANS                 │
│ Your table is waiting      │       │ # 483021       CONFIRMED   │
│ for you.                   │       │ Friday, December 25        │
│ #483021                    │       │ 7:00 PM · 4 guests · T4    │
│ Friday, December 25        │       │ PRE-ORDER                  │
│ 7:00 PM · Table 4          │       │ 1 × Samarkand plov         │
│ 1 × Samarkand plov         │       │ 2 × Garden greens          │
│ [ View my bookings       ] │       │ Total 148,000 UZS          │
└────────────────────────────┘       │ [ Cancel booking         ] │
                                     ├────────────────────────────┤
                                     │     Home   Menu   Bookings │
                                     └────────────────────────────┘
```

## User flow for four guests, Friday 19:00, one plov and two salads

```mermaid
flowchart TD
  H[Home] -->|Tap Book a table| B[Choose date, 19:00 and 4 guests]
  B --> A{Is a table free?}
  A -->|No| S[Show nearby available times]
  S -->|Choose another time| B
  A -->|Yes| C[Enter name and phone]
  C -->|Tap Choose your dishes| P[Pre-order]
  P -->|Set plov quantity to 1| P
  P -->|Set salad quantity to 2| P
  P -->|Review total in UZS and confirm| F[Booking confirmed]
  F -->|Tap View my bookings| M[My bookings]
```
