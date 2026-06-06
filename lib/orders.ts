export type OrderItem = {
  name: string
  qty: string
  wishlist?: boolean
}

export type Order = {
  id: string
  name: string
  area: string
  phone: string
  slot: "morning" | "evening"
  day: "today" | "tomorrow"
  status: "pending" | "delivered"
  priceMismatch?: boolean
  note?: string
  items: OrderItem[]
}

export const ORDERS: Order[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    area: "HFC A",
    phone: "919876543210",
    slot: "morning",
    day: "today",
    status: "pending",
    priceMismatch: true,
    note: "Leave at the security gate, call before arriving.",
    items: [
      { name: "Tomato", qty: "1kg" },
      { name: "Onion", qty: "2kg" },
      { name: "Potato", qty: "2kg" },
      { name: "Coriander", qty: "2 bunch" },
      { name: "Mango", qty: "1 box", wishlist: true },
    ],
  },
  {
    id: "2",
    name: "Priya Nair",
    area: "Panvel",
    phone: "919812345678",
    slot: "morning",
    day: "today",
    status: "pending",
    note: "Ring the bell twice — baby sleeping.",
    items: [
      { name: "Spinach", qty: "2 bunch" },
      { name: "Carrot", qty: "1kg" },
      { name: "Cucumber", qty: "500g" },
      { name: "Lemon", qty: "6 pcs" },
    ],
  },
  {
    id: "3",
    name: "Imran Khan",
    area: "HFC C",
    phone: "919800011122",
    slot: "evening",
    day: "today",
    status: "delivered",
    items: [
      { name: "Capsicum", qty: "500g" },
      { name: "Cauliflower", qty: "1 pc" },
      { name: "Green Chilli", qty: "250g" },
      { name: "Strawberry", qty: "2 box", wishlist: true },
    ],
  },
  {
    id: "4",
    name: "Sneha Patil",
    area: "Panvel",
    phone: "919733344455",
    slot: "evening",
    day: "tomorrow",
    status: "pending",
    note: "Prefer ripe bananas only.",
    items: [
      { name: "Banana", qty: "1 dozen" },
      { name: "Apple", qty: "1kg" },
      { name: "Beetroot", qty: "500g" },
    ],
  },
]
