# Sweet Shop Management System

A full-stack **Sweet Shop Management System** built using **Spring Boot** for the backend and **React (Vite)** for the frontend.  
The application supports user authentication, role-based access control, inventory management, and purchasing functionality.

This project was developed as part of a technical assignment with a strong focus on clean architecture, security, and transparent AI usage.

---

## Project Overview

The system allows users to register, log in, browse available sweets, and purchase them.  
Admin users can manage the sweets inventory by adding, updating, or deleting items.

The backend exposes RESTful APIs secured with JWT authentication, and the frontend consumes these APIs to provide a modern single-page application (SPA).

---

## Features

### User Features
- User registration and login
- JWT-based authentication
- View all available sweets
- Search sweets
- Purchase sweets (purchase button disabled when quantity is zero)

### Admin Features
- Admin login
- Add new sweets
- Update sweet details
- Delete sweets
- Inventory management

---

## Tech Stack

### Backend
- Java (Core Java)
- Spring Boot
- Spring Security
- JWT Authentication
- PostgreSQL
- Maven

### Frontend
- React (Vite)
- JavaScript
- HTML, CSS
- Axios
- React Router

### Tools
- Postman (API testing)
- Git & GitHub

---

## Project Structure

```text
sweet-shop-backend-final/
└── sweet-shop-backend/
    └── Spring Boot backend source code

Sweet-shop-frontend/
└── vite-project/
    └── React frontend source code



## Backend Overview

The backend of this application is built using **Spring Boot** and follows a layered architecture consisting of controllers, services, repositories, and configuration layers.

Key backend responsibilities include:
- User authentication and authorization using **Spring Security and JWT**
- Role-based access control (Admin and User)
- CRUD operations for sweets inventory
- Secure REST API design
- Database interaction using **PostgreSQL**
- Exception handling and validation

All backend APIs were tested using **Postman** to ensure correctness and security.


## About Me

I am a backend-focused developer with strong experience in **Core Java and Spring Boot**, particularly in building secure REST APIs, implementing JWT-based authentication, and working with relational databases like **PostgreSQL**.

I am comfortable with backend concepts such as authentication, authorization, role-based access control, validation, exception handling, and API testing using **Postman**.

I have a solid foundation in **HTML, CSS, and JavaScript**, and I am currently expanding my skills in **React** by building real-world projects. For the frontend of this project, I followed a guided and iterative approach while actively learning React concepts such as components, routing, and API integration.

This project reflects my strength in backend development and my willingness to learn and adapt to new technologies on the frontend.
