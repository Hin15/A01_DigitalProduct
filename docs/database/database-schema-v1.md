# Database Schema V1

## users

| Field | Type |
|---------|---------|
| id | UUID |
| email | VARCHAR |
| password_hash | VARCHAR |
| username | VARCHAR |
| role | ENUM |
| created_at | TIMESTAMP |

---

## wallets

| Field | Type |
|---------|---------|
| id | UUID |
| user_id | UUID |
| balance | DECIMAL |
| created_at | TIMESTAMP |

---

## categories

| Field | Type |
|---------|---------|
| id | UUID |
| name | VARCHAR |

---

## products

| Field | Type |
|---------|---------|
| id | UUID |
| category_id | UUID |
| name | VARCHAR |
| description | TEXT |
| cost_price | DECIMAL |
| sell_price | DECIMAL |
| stock | INTEGER |
| created_at | TIMESTAMP |

---

## orders

| Field | Type |
|---------|---------|
| id | UUID |
| user_id | UUID |
| total_price | DECIMAL |
| status | ENUM |
| created_at | TIMESTAMP |

---

## payments

| Field | Type |
|---------|---------|
| id | UUID |
| user_id | UUID |
| amount | DECIMAL |
| slip_url | TEXT |
| status | ENUM |
| created_at | TIMESTAMP |

---

## transactions

| Field | Type |
|---------|---------|
| id | UUID |
| user_id | UUID |
| amount | DECIMAL |
| type | ENUM |
| created_at | TIMESTAMP |

---

## admin_logs

| Field | Type |
|---------|---------|
| id | UUID |
| admin_id | UUID |
| action | TEXT |
| created_at | TIMESTAMP |