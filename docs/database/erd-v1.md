# ER Diagram V1

## Relationships

users (1) ------ (1) wallets

users (1) ------ (N) orders

users (1) ------ (N) payments

users (1) ------ (N) transactions

categories (1) ------ (N) products

users (1) ------ (N) admin_logs

---

## Business Flow

User
↓
Topup Wallet
↓
Create Order
↓
Purchase Product
↓
Transaction Recorded

---

## Product Flow

Category
↓
Product
↓
Order