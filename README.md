# 📚 MyBooks - Library Manager

A modern, responsive web application built with **Angular 21** and **.NET Core API** to manage your favorite book collections. This app features a Responsive UI, reactive state management using **Signals**, and full CRUD capabilities.

## 🚀 Features

- **Global Library View:** See every book in the database on one master page.
- **Custom Collections:** Create and delete lists
- **Book Management:** Add or remove books from specific lists with real-time UI updates.
- **Modern UI:** Responsive design with floating labels and responsive layouts.

---

## 🛠️ Prerequisites

- **Node.js:** v20 or higher
- **Angular CLI:** v21.0.0
- **.NET SDK:** 10.0
- **Database:** SQLite (or your configured SQL Server)

---

## 📦 Installation & Setup

### 1. Backend (.NET Core)
1. Navigate to the backend Application
2. Restore dependencies: `dotnet restore`
3. Update the database: `dotnet ef database update`
4. Run the API: `dotnet run`
   - *The API will usually be available at `http://localhost:58361/`

### 2. Frontend (Angular)
1. Navigate to the project root: `cd MyBooks`
2. Install dependencies: `npm install`
3. Start the dev server: `npm start`
4. Open your browser to: `http://localhost:4200`

---

## 🧪 Development Commands

### Linting
To check code quality and formatting (ESLint):
```bash
npm run lint