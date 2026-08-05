# User Flows

---

# Overview

This document describes how users interact with Kascade throughout a product launch.

## Actors

- Customer (San)
- Launch Manager (Kim)
- KAI (Kascade Artificial Intelligence)

KAI continuously monitors all active product launches and automatically manages launch operations.

---

# Customer Journey

## Browse Products

Customer opens Kascade

↓

Views Active & Upcoming Launches

↓

Selects a Product

↓

Views Product Details

↓

Clicks **Buy Now**

↓

System checks current launch status

↓

Is Virtual Queue Active?

YES

↓

Customer enters Virtual Queue

↓

Displays

- Queue Position
- Estimated Wait Time
- Queue Progress
- Live Queue Updates

↓

Turn Arrives

↓

Enter Checkout

↓

Reservation Timer Starts

↓

Complete Payment

↓

Order Confirmed

------------------------------------------------

NO

↓

Proceed directly to Checkout

↓

Reservation Timer Starts

↓

Complete Payment

↓

Order Confirmed

---

# Cart Reservation Flow

Customer enters Checkout

↓

Product inventory is reserved

↓

Reservation countdown starts

↓

Payment completed?

YES

↓

Order Confirmed

---------------------------------------

NO

↓

Reservation expires

↓

Inventory released

↓

Product removed from cart

↓

Customer notified

↓

Customer may purchase again if inventory is available

---

# KAI Launch Monitoring Flow

Launch Published

↓

KAI starts monitoring

↓

Every 30 seconds

↓

Collect launch metrics

- Active Visitors
- Product Views
- Buy Now Clicks
- Queue Size
- Orders Per Minute
- Checkout Success Rate
- Reservation Expirations
- Remaining Inventory
- Error Rate

↓

Analyze current demand

↓

Demand exceeds threshold?

YES

↓

Activate Virtual Queue

↓

Adjust customer admission rate

↓

Continue monitoring

---------------------------------------

NO

↓

Virtual Queue remains disabled

↓

Continue monitoring

↓

Demand decreases?

YES

↓

Disable Virtual Queue

↓

Continue monitoring until launch ends

↓

Generate Launch Report

---

# Launch Manager Journey

Launch Manager logs in

↓

Dashboard

↓

Create Product

↓

Configure Inventory

↓

Configure Launch

- Launch Date
- Launch Time
- Reservation Duration

↓

Publish Launch

↓

Monitor Dashboard

↓

View

- Launch Health
- Queue Status
- Active Users
- Orders
- Revenue
- KAI Status
- AI Insights

↓

Override AI decisions (if required)

↓

Launch Ends

↓

Review

- Sales Report
- Queue Analytics
- AI Decision History
- Customer Metrics

---

# High-Level Decision Flow

Customer clicks Buy Now

↓

Read Launch Status

↓

Virtual Queue Active?

YES
    ↓
Enter Queue
    ↓
Turn Arrives
    ↓
Checkout
    ↓
Reservation Timer
    ↓
Payment
    ↓
Order Success

---------------------------------------

NO
    ↓
Checkout
    ↓
Reservation Timer
    ↓
Payment
    ↓
Order Success

---

# KAI Background Flow

Launch Starts

↓

Monitor every 30 seconds

↓

Collect Metrics

↓

Predict Demand

↓

Update Launch Status

↓

Queue Needed?

YES
    ↓
Enable Virtual Queue
    ↓
Adjust Admission Rate

NO
    ↓
Disable Virtual Queue

↓

Repeat until Launch Ends

↓

Generate Launch Analytics