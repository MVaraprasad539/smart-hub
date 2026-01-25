<<<<<<< HEAD
# 🚀 Smart Link Hub

Smart Link Hub is a rule-based link management platform that generates a **single public hub URL** to host multiple user-defined links.  
Links are **dynamically displayed and prioritized** using configurable rules, with built-in analytics and optional sharing enhancements.

---

## 🎯 Objectives

This project fulfills all objectives defined in the problem statement:

- Generate a single public URL that hosts multiple links
- Dynamically prioritize and display links based on configurable rules
- Provide analytics to understand link performance
- Be designed with scalability, security, and extensibility in mind

---

## ✨ Key Features

### 🔗 Single Public Hub URL
- One shareable URL: `hub.html?id=<hubId>`
- Hosts multiple user-defined links
- Publicly accessible without login
- Similar to Linktree, but with intelligent rule-based behavior

---

## ⚙️ Rule-Based Link Display (Section 2)

Links are dynamically displayed and prioritized based on the following rules:

### 📱 Device-Based Rules
- Show links only on mobile devices
- Show links only on desktop devices
- Or show on all devices

### ⏰ Time-Based Rules
- Links can be configured to appear only within a specific time range
- Outside the configured time window, links are hidden

### 🌍 Location-Based Rules
- Links can be restricted to specific countries
- Users outside the selected country will not see restricted links

### 📊 Click-Performance-Based Rules
- Frequently clicked links are automatically promoted
- Helps surface the most relevant or popular links

### ⚙️ Configurable Without Code Changes
- All rules are managed via the dashboard UI
- No redeployment or code edits required

✅ **All Section 2 requirements are fully implemented**

---

## 📊 Analytics & Monitoring (Section 3)

The dashboard provides real-time analytics, including:

- **Total hub visits**
- **Individual link click counts**
- **Top-performing link**
- **Least-performing link**
- **Structured analytics table**
  - Link name vs click count

### 📥 Exportable Analytics (Bonus)
- Analytics can be exported as a **CSV report**
- Enables offline analysis and reporting

✅ **All Section 3 requirements are fully implemented**

---

## 🧠 Backend & System Design (Section 4)

### Backend Service
- Firebase Firestore is used as the backend
- Provides persistent storage and scalable infrastructure

### API Layer
- Firestore SDK is used for:
  - Creating, updating, and deleting links
  - Fetching hub and analytics data

### Input Validation & Error Handling
- Required fields are validated
- Only valid `http://` or `https://` URLs are accepted
- User-friendly error messages are shown
- Errors are handled gracefully on the client side

### Rate Limiting & Abuse Prevention
- Hub visits are counted once per session
- Repeated rapid clicks are throttled at the client level
- Firebase quotas provide backend-level protection

### Non-Functional Requirements
- **Scalability:** Serverless Firebase backend auto-scales
- **Performance:** Fast, responsive, client-side UI
- **Security:** Input validation and controlled write access
- **Extensibility:** Modular design allows easy addition of new rules or analytics

✅ **All Section 4 requirements are fully implemented**

---

## 🔳 QR Code Sharing (Optional Enhancement)

- A QR code is automatically generated for each public hub URL
- Users can scan the QR code to open the hub instantly
- QR code can be downloaded as an image for sharing

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Firebase Firestore
- **Hosting:** Static hosting (Local / Netlify compatible)
- **Architecture:** Client-driven, cloud-backed, modular design

---


---

## ▶️ How to Run

### Local
1. Open `index.html` directly  
   **or**
2. Run a local server:
   ```bash
   npx serve



🏆 Summary

Smart Link Hub delivers an intelligent, analytics-driven link management solution that fully satisfies all functional and non-functional requirements of the problem statement.
The project demonstrates scalable design, rule-based decision logic, and real-world usability using a modern serverless backend.
=======
# infinityhubs
>>>>>>> 06c9d279ab26ddd70eb1d70e22cf8465ce108577
