# Affordmed Campus Hiring Evaluation - Frontend Track

This repository contains the complete implementation for the Affordmed Frontend Engineering Evaluation. It is divided into two main stages: a backend priority sorting engine and a responsive Next.js frontend application.

## 🚀 Project Overview

1. **Stage 1: Notification Engine (`notification_app_be`)**
   - Implemented a custom **Min-Heap (Priority Queue)** algorithm in Node.js to sort and maintain the Top N most critical notifications.
   - Algorithm calculates priority using a weighted formula: `(Type Weight * 0.6) + (Recency Score * 0.4)`. Weights strictly adhere to the requirement: Placement (3) > Result (2) > Event (1).
   - Securely logs all operations using the mandatory `logger.js` middleware.

2. **Stage 2: Frontend Dashboard (`notification_app_fe`)**
   - Built a highly responsive and perfectly styled dashboard using **Next.js** and **Material UI (MUI)**.
   - Features dynamic filtering, Day/Night mode styling, read/unread state tracking via `localStorage`, and a dedicated Priority Inbox view.
   - Implemented a Next.js Server API Proxy to bypass browser CORS restrictions, allowing the frontend to securely invoke the backend logging middleware.

## 📁 Repository Structure

```text
.
├── logging_middleware/               # Mandatory Affordmed logging module
├── notification_app_be/              # Stage 1: Backend Priority Algorithm
├── notification_app_fe/              # Stage 2: Next.js Frontend Dashboard
├── Notification_System_Design.md     # Mandatory Stage 1 technical documentation
└── README.md                         # Project documentation
```

## 🛠️ Setup & Execution

### Running Stage 1 (Backend Priority Script)
```bash
cd notification_app_be
npm install
node index.js
```
*This will fetch live notifications, sort them using the Min-Heap algorithm, output the top 10 to the console, and log the event.*

### Running Stage 2 (Frontend Application)
```bash
cd notification_app_fe
npm install
npm run dev
```
*Open `http://localhost:3000` in your browser to view the application.*

---

## 📸 Media & Demonstration

### Stage 1: Backend Algorithm Output
Below is the screenshot demonstrating the successful output of the Min-Heap priority sorting algorithm from Stage 1:

![Stage 1 Console Output](./screenshots/backend_output.png)

### Stage 2: Full-Stack Application Demo (Mobile & Desktop)
Below is the video demonstration showcasing the responsiveness, functionality, and design of the Next.js frontend application across both desktop and mobile views:

**🎥 [Link to Application Demo Video (e.g., Google Drive / YouTube)]**

---
*Developed for the Afford Medical Technologies Campus Hiring Evaluation.*
