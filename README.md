# Nexcart — Full-Stack E-Commerce Platform

Nexcart is an end-to-end full-stack e-commerce web application built with a **Java** backend, **React (Vite + Tailwind CSS)** frontend, and **MySQL** relational database. It supports user authentication, product browsing and filtering, shopping cart state management, checkout workflows, and order history tracking.

---

## Key Features
* **User Authentication & Authorization:** Secure user registration, login, and session/token-based route protection.
* **Product Catalog & Search:** Dynamic product listing, category navigation, and detailed product views.
* **Shopping Cart & Checkout:** Real-time cart updates (add, remove, quantity adjustment) persisted across sessions and integrated with order placement.
* **Order Management:** Complete checkout pipeline and user order history tracking.
* **RESTful API Architecture:** Clean separation between the React client and Java REST backend services.

---

## Tech Stack
* **Frontend:** React, Vite, Tailwind CSS, JavaScript (ES6+), Axios
* **Backend:** Java 17+, Maven, RESTful APIs
* **Database:** MySQL 8.0+

---

## System Architecture & Database Design

### High-Level Design (HLD)
![High-Level Design](Nexcart_HLD.jpg)

### Low-Level Design (LLD)
![Low-Level Design](Nexcart_LLD.jpg)

### Entity-Relationship (ER) Diagram
![ER Diagram](Nexcart_ER_Diagram.jpg)

---

## Project Structure
```text
Nexcart-E-Commerce-platform/
├── backend/                  # Java REST API backend & Maven configuration
│   └── src/main/
│       ├── java/             # Controllers, Services, Models & Data Access
│       └── resources/        # Application & database configuration
├── frontend/                 # React + Vite + Tailwind CSS client
│   └── src/
│       ├── components/       # Reusable UI components (Navbar, ProductCard, CartItem)
│       ├── context/          # Global state management (AuthContext, CartContext)
│       ├── pages/            # Application views (Home, ProductDetail, Cart, Checkout, OrderHistory)
│       └── services/         # API integration layer
├── Nexcart_HLD.jpg           # High-Level Architecture Diagram
├── Nexcart_LLD.jpg           # Low-Level Component Diagram
└── Nexcart_ER_Diagram.jpg    # MySQL Database Schema Diagram
