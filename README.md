# 🚀 Smart Link Hub

Smart Link Hub is a rule-based link management platform that generates a **single public URL** to host multiple user-defined links.  
Links are **dynamically displayed and prioritized** using configurable rules, with built-in analytics and a scalable backend.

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
- One shareable link: `hub.html?id=<hubId>`
- Hosts multiple user-defined links
- Similar to Linktree, but with intelligent behavior

---

## ⚙️ Rule-Based Link Display (Section 2)

Links are dynamically displayed and prioritized based on the following rules:

- **📱 Device-based rules**
  - Show links only on mobile or desktop devices
- **⏰ Time-based rules**
  - Display links only within a configured time range
- **🌍 Location-based rules**
  - Display links based on the user’s country
- **📊 Click-performance-based rules**
  - Frequently clicked links are automatically promoted
- **⚙️ Configurable without code changes**
  - All rules are managed via the dashboard UI

✅ Section 2 requirements are fully implemented.

---

## 📊 Analytics & Monitoring (Section 3)

The system tracks and presents the following analytics:

- **Total hub visits**
- **Individual link click counts**
- **Top-performing link**
- **Least-performing link**
- **Structured analytics output**
  - Table showing link names and click counts

Analytics are displayed directly in the dashboard for easy interpretation.

✅ Section 3 requirements are fully implemented.

---

## 🧠 Backend & System Design (Section 4)

### Backend Service
- Firebase Firestore is used as the backend
- Provides persistent data storage and real-time updates

### APIs
- Firestore SDK acts as the API layer for:
  - Creating, updating, and deleting links
  - Retrieving analytics data

### Input Validation & Error Handling
- Required fields are validated
- Only valid `http://` or `https://` URLs are accepted
- User-friendly error messages are shown
- Errors are handled gracefully using `try/catch`

### Rate Limiting & Abuse Prevention
- Rapid repeated clicks are throttled
- Hub visits are counted once per session
- Firebase’s built-in quotas provide additional protection

### Non-Functional Requirements
- **Scalability:** Serverless Firebase backend auto-scales
- **Performance:** Fast-loading, responsive UI
- **Security:** Input validation and controlled data access
- **Extensibility:** Modular architecture allows easy addition of new rules

✅ Section 4 requirements are fully implemented.

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Firebase Firestore
- **Hosting:** Local / Static hosting (works on `127.0.0.1`)
- **Architecture:** Modular, client-driven with cloud backend

---

## ▶️ How to Run

1. Open `index.html`
2. Click **Create Your Hub**
3. Add links and configure rules in the dashboard
4. Copy the generated public hub URL
5. Open the hub URL to view smart link behavior
6. Monitor analytics from the dashboard

---

## 🏆 Summary

Smart Link Hub delivers an intelligent, scalable, and analytics-driven link management solution that fully satisfies all requirements of the problem statement.

---
# smarthub
