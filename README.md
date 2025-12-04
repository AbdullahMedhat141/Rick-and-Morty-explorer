# 🚀 Rick & Morty Explorer

## 📌 Description

A lightweight React + TypeScript application that allows users to browse characters from the Rick & Morty universe, search instantly by name, and view detailed information for each character using data from the public Rick & Morty API.

---

## ⭐ Features

- **Character Browser** – Explore all characters from the Rick & Morty universe
- **Real-Time Search** – Instantly filter characters by name
- **Character Details Page** – View detailed info including origin, species, and more
- **Component-Based Architecture** – Clean, modular, and scalable code structure
- **API Integration** – Live character and episode data from the Rick & Morty API
- **Fully Typed with TypeScript** – Strong typing for safety and easier maintenance
- **Fast Performance** – Powered by Vite for quick builds and smooth navigation
- **Responsive Layout** – Works across desktop and mobile devices

---

## 🧰 Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **CSS (component-scoped)**
- **Rick & Morty API**

---

## ⚙️ Installation Guide

### 1. Clone the repository

```bash
git clone https://github.com/AbdullahMedhat141/Rick-and-Morty-explorer.git
cd rick-morty-explorer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

---

## 📡 API Reference

This project uses the **Rick & Morty REST API**:  
https://rickandmortyapi.com/

### Main Endpoints Used

#### 🔹 Fetch all characters

```
GET https://rickandmortyapi.com/api/character
```

#### 🔹 Search characters by name

```
GET https://rickandmortyapi.com/api/character/?name=<query>
```

#### 🔹 Fetch a character by ID

```
GET https://rickandmortyapi.com/api/character/<id>
```

#### 🔹 Fetch episodes for a character

Each episode URL from the character object is fetched individually:

```
GET https://rickandmortyapi.com/api/episode/<id>
```
