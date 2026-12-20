# Booking and pre-order sequence

```mermaid
sequenceDiagram
  actor Guest
  participant App
  participant Service as Booking service
  participant Table
  participant Kitchen
  Guest->>App: chooseSlot(date, time, guests)
  App->>Service: findFreeTable(date, time, guests)
  Service->>Table: isFree(date, time, guests)
  Table-->>Service: matching table or none
  alt table found
    Service-->>App: available(table)
    App-->>Guest: show selected slot as available
  else no free table
    Service-->>App: suggestAlternativeTimes(date, guests)
    App-->>Guest: show nearby times
    Guest->>App: choose another time
    App->>Service: findFreeTable(date, newTime, guests)
  end
  Guest->>App: add dishes and quantities
  loop for each dish
    App->>App: add OrderItem(menuItem, quantity)
  end
  Guest->>App: confirm booking and pre-order
  App->>Service: createBooking(customer, table, slot)
  Service->>Service: confirm booking
  Service->>Service: createPreOrder(items)
  Service->>Kitchen: send pre-order and kitchen start time
  Kitchen-->>Service: accepted
  Service-->>App: confirmation number
  App-->>Guest: show confirmation and order summary
```
