# Job Portal - Full Stack Application

This document outlines the steps to run the complete Job Portal application, including Fraud Detection and MySQL integration.

## Prerequisites
- **Node.js** (v16+)
- **Java** (JDK 17)
- **Maven** (v3.8+)
- **MySQL Database** (Running on localhost:3306)

## Features

### 1. Advanced Fraud Detection (AI-Driven)
- **Student Verification**: Automatically flags suspicious college names or ID patterns. Simulates ID document verification scoring.
- **Employee Verification**: Enforces official company email domains (rejects public domains like gmail/yahoo). Checks domains against corporate registries (simulated).
- **Real-time Feedback**: Signups return immediate status (VERIFIED, PENDING, REJECTED).

### 2. Secure Data Storage
- **MySQL Integration**: User data is securely stored in a MySQL database.
    - Database Name: `jobintern_db`
    - Tables: `students`, `employees`

### 3. Scalable Frontend
- **React + Vite**: High-performance frontend.
- **Role-Based**: Distinct flows for Students and Employees.

## Setup Instructions

### 1. Database Setup (MySQL)
Ensure your MySQL server is running. The application will automatically create the database `jobintern_db` if it doesn't exist (configured via `createDatabaseIfNotExist=true`).
- **Username**: `root`
- **Password**: `vicky1234`
*(Update `backend/src/main/resources/application.properties` if your credentials differ)*

### 2. Backend (Spring Boot)
1.  Navigate to `backend`:
    ```bash
    cd backend
    ```
2.  Run the application:
    ```bash
    mvn spring-boot:run
    ```
    *(Use IDE or set `JDK_JAVA_OPTIONS` if you encounter JVM errors as noted previously)*

### 3. Frontend (React)
1.  Navigate to `frontend`:
    ```bash
    cd frontend
    ```
2.  Run the dev server:
    ```bash
    npm run dev
    ```
3.  Access at `http://localhost:5173`.

## Testing the Fraud Detection
- **Try signing up as an Employee** with a `@gmail.com` address -> **REJECTED**.
- **Try signing up as a Student** with a very short college name -> **FLAGGED**.
- **Valid inputs** will result in **VERIFIED** or **PENDING** status based on the simulation score.
