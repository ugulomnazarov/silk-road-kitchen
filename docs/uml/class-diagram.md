# Class diagram

```mermaid
classDiagram
  class Customer {
    +String name
    +String phone
  }
  class Booking {
    +String id
    +Date date
    +Time time
    +int guests
    +BookingStatus status
    +confirm() void
    +cancel() void
  }
  class Table {
    +int number
    +int seats
    +isFree(date, time) bool
  }
  class PreOrder {
    +total() int
    +kitchenStartTime() Time
  }
  class OrderItem {
    +int quantity
    +subtotal() int
  }
  class MenuItem {
    +String name
    +String category
    +int priceUZS
    +int preparationMinutes
  }
  Customer "1" --> "0..*" Booking : makes
  Table "1" <-- "0..*" Booking : reserves
  Booking "1" *-- "0..1" PreOrder : contains
  PreOrder "1" *-- "1..*" OrderItem : consists of
  MenuItem "1" <-- "0..*" OrderItem : selected as
```

`BookingStatus` has `requested`, `confirmed` and `cancelled`. A pre-order is composed of its order items and cannot exist without its booking. An item subtotal is `quantity × priceUZS`; the pre-order total is the sum of subtotals.
