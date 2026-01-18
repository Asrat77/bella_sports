

Football Jersey E‑Commerce Platform
## Additional Requirements Specification
## 1. Overview
This document organizes and formalizes the additional functional and administrative requirements for a
football jersey e‑commerce website. The platform focuses on selling authentic football jerseys and
related items, supporting customization, branch-based stock management, promotions, and customer
engagement features.
Platform scope: Web application only (for now).
## 2. User Accounts & Access
● Customers must create an account to place orders.
● Logged-in users are required for:
○ Placing orders
○ Participating in challenges
○ Using promo codes
○ Receiving store credits
## 3. Product & Category Management
## 3.1 Product Categories
Products are grouped into mutually exclusive categories (a product belongs to only one category).
Category dimensions include:
● League (e.g., EPL, La Liga, Serie A)
## ● Season (e.g., 2023/24, 2024/25)
● Product type:
○ Jersey (Fan Jersey / Game Jersey)
## ○ Scarf
## ○ Tracksuit
● Age group:
## ○ Adult
○ Kids (kids are used as models for more relatable content)
Admins can create, edit, and manage categories.

## 4. Homepage & Marketing Content
The homepage highlights key products and engagement elements:
● New arrivals (recently added products)
● Best sellers (Top 3 products)
● Iconic jerseys (legendary or historic kits)
● Football-related news or announcements
## 5. Jersey Customization
## 5.1 Customization Options
## ● Name (text)
## ● Number
● Font (tracked as stock)
● Font color
## 5.2 Customization Rules
● Each jersey has one predefined font color, set by admin
● Font availability is tracked in stock
● Customers see font availability before placing an order
● If a font becomes unavailable later:
○ Admin notifies the customer during order confirmation
○ Order is paused until customer agrees to an alternative
Customization does not affect delivery time display on the user side.
## 6. Challenges & Customer Engagement
## Score Guessing Challenge
● Admin selects a specific football match
● Customers guess the final score
● When the match ends:
○ Admin enters the correct score
○ System automatically generates a list of customers who guessed correctly
## Requirements:
● Only logged-in users can participate
● Challenges are time-bound per match

## 7. Promotions & Influencer Tracking
## Promo Codes
● Promo codes are generated per influencer
● Each promo code:
○ Is single-use per customer
○ Can have an expiry date (optional)
○ Can also be manually disabled by admin
## Tracking
● System tracks:
○ Revenue generated per influencer
○ Number of orders using each promo code
## 8. Store Credit Handling
● Store credits can be:
○ Given as rewards (challenges, compensation, admin decision)
○ Used together with promo codes
● Store credits may expire, but expiration is optional and admin-configurable
## 9. Stock & Branch Management
## 9.1 Stock Structure
● Main Store (Warehouse)
● Branches (retail locations)
## 9.2 Stock Rules
● Products are first stored in the main store
● When stock is assigned to a branch:
○ Main store stock decreases
○ Branch stock increases
● A branch can sell a product only if it has local stock
● Products can be sold via:
○ Self pickup
## ○ Delivery
## 9.3 Stock Transfer

● Admins can transfer stock between branches
● Main store does not sell directly to customers (for now)
## 10. Order Flow & Delivery Confirmation
● Customers choosing delivery:
○ Order status starts as Pending Confirmation
○ Call center contacts customer for confirmation
● If customer confirms:
○ Order proceeds to processing
● If customer does not confirm:
○ Admin can cancel the order
## 11. Refund & Exchange Policy
## Refund Rules
● Customized jerseys (name/number printed):
○ No refunds
● Non-customized jerseys:
○ No cash refund
○ Exchange allowed if customer pays 50% of the delivery fee
## 12. Admin Roles & Access Levels
## Admin Levels
## ● Super Admin
## ● Manager
## ● Sales Clerk
## Permissions
● Role-based access control
● Super Admin can:
○ Create/remove admin users
○ Revoke access when an employee leaves
## 13. Admin Analytics & Reporting
Admins have access to reports filtered by:

## ● Date / Week / Month
## ● Branch
## ● Category
## ● Product
Analytics include:
● Best-selling products per category
● Revenue per branch
● Revenue per influencer
Export options: CSV / Excel
- Key System Flow Diagrams (Textual)
## 14.1 Stock Assignment Flow
## Main Store Stock
↓ assign
## Branch Stock
↓ sale
## Customer Order

## 14.2 Order Confirmation Flow
## Order Placed
## ↓
## Pending Confirmation
↓ call center
## Confirmed / Cancelled

## 14.3 Customization Validation Flow
## Select Jersey → Select Font
## ↓
## Font In Stock?
## Yes → Proceed
## No  → Notify Customer

## 15. Future Considerations
● Mobile application

● Direct warehouse-to-customer sales
● Advanced recommendation engine
● Automated delivery partner integration
