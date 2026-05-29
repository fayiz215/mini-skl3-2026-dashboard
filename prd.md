
# PRD — Weather Dashboard App

## 1. Project Overview

### Nama Project

Weather Dashboard App

### Deskripsi

Aplikasi dashboard bertema cuaca yang dibuat menggunakan React + Vite dengan desain modern seperti aplikasi weather mobile. Aplikasi menggunakan CSS Modules agar styling setiap komponen terisolasi dan lebih rapi.

Data yang digunakan masih berupa data statis lokal tanpa menggunakan API fetching.

Project ini dibuat untuk melatih:

* Component-based architecture
* CSS Modules
* Props
* Local Static Data
* Responsive Layout
* Clean UI Design

---

# 2. Goals

## Tujuan Utama

Membuat dashboard modern dengan tampilan aplikasi cuaca menggunakan React dan CSS Modules.

## Tujuan Pembelajaran

User memahami:

* Cara menggunakan CSS Modules
* Cara membuat layout dashboard modern
* Cara memisahkan styling tiap komponen
* Cara menggunakan data lokal di React
* Cara rendering data menggunakan `.map()`

---

# 3. Tech Stack

| Technology     | Usage            |
| -------------- | ---------------- |
| React          | Frontend Library |
| Vite           | Build Tool       |
| HTML5          | Structure        |
| CSS Modules    | Styling          |
| JavaScript ES6 | Logic            |

---

# 4. Features

## 4.1 Dashboard Weather Layout

Dashboard menampilkan:

* Nama kota
* Suhu cuaca
* Kondisi cuaca
* Kelembapan
* Kecepatan angin
* Forecast sederhana

---

## 4.2 CSS Modules

Setiap komponen memiliki file CSS sendiri:

```bash id="k3d0vb"
WeatherCard.jsx
WeatherCard.module.css
```

Keuntungan:

* Styling tidak bentrok
* Lebih clean
* Mudah maintenance

---

## 4.3 Data Statis Lokal

Data masih disimpan di file lokal:

```js id="q8n4xt"
const weatherData = {
  city: "Jakarta",
  temperature: "29°C",
  condition: "Cloudy",
  humidity: "78%",
  wind: "12 km/h"
}
```

---

## 4.4 Dynamic Rendering

Forecast dirender menggunakan:

```jsx id="n7m1wr"
forecast.map((item) => (
  <ForecastCard />
))
```

---

# 5. UI Requirements

## Design Style

* Modern Dashboard
* Minimalist
* Clean UI
* Mobile App Inspired
* Glassmorphism Style

---

## Color Palette

| Color   | Usage          |
| ------- | -------------- |
| #0039c8 | Primary        |
| #ffffff | Background     |
| #adff01 | Accent         |
| #0f172a | Dark Card      |
| #e2e8f0 | Secondary Text |

---

# 6. Folder Structure

```bash id="j2f7ea"
src/
│
├── components/
│   ├── WeatherCard.jsx
│   ├── ForecastCard.jsx
│   ├── WeatherInfo.jsx
│   └── Navbar.jsx
│
├── styles/
│   ├── WeatherCard.module.css
│   ├── ForecastCard.module.css
│   ├── WeatherInfo.module.css
│   └── Navbar.module.css
│
├── data/
│   └── weatherData.js
│
├── App.jsx
└── main.jsx
```

---

# 7. Component Requirements

## WeatherCard.jsx

### Function

* Menampilkan suhu utama
* Menampilkan nama kota
* Menampilkan kondisi cuaca

---

## ForecastCard.jsx

### Function

* Menampilkan forecast harian

### Props

| Props       | Type   |
| ----------- | ------ |
| day         | string |
| temperature | string |
| icon        | string |

---

## WeatherInfo.jsx

### Function

* Menampilkan humidity
* Menampilkan wind speed
* Menampilkan pressure

---

# 8. Data Structure

```js id="h5v9zp"
const forecast = [
  {
    id: 1,
    day: "Monday",
    temperature: "29°C",
    condition: "Sunny"
  },
  {
    id: 2,
    day: "Tuesday",
    temperature: "27°C",
    condition: "Rainy"
  }
]
```

---

# 9. UI Layout

```plaintext id="x3k8pb"
---------------------------------
|       WEATHER DASHBOARD       |
|                               |
|          29°C                 |
|          Jakarta              |
|          Cloudy ☁️            |
|                               |
| Humidity: 78%                 |
| Wind: 12 km/h                 |
|                               |
| Forecast                      |
| Mon  29°C                     |
| Tue  27°C                     |
---------------------------------
```

---

# 10. Functional Requirements

## User Can

* Melihat cuaca utama
* Melihat forecast sederhana
* Melihat informasi cuaca tambahan

---

# 11. Non Functional Requirements

* Responsive Design
* Clean Code
* Reusable Components
* Organized Styling
* Fast Rendering

---

# 12. Development Steps

## Step 1

Create React Vite Project

```bash id="m8x4ls"
npm create vite@latest
```

## Step 2

Install Dependencies

```bash id="y1c6qw"
npm install
```

## Step 3

Run Development Server

```bash id="v0n2ke"
npm run dev
```

---

# 13. Success Criteria

Project dianggap berhasil jika:

✅ Dashboard tampil modern
✅ Menggunakan CSS Modules
✅ Styling tiap komponen terisolasi
✅ Menggunakan data statis lokal
✅ Responsive mobile
✅ Menggunakan React + Vite
✅ Layout mirip aplikasi cuaca

---

# 14. Example User Story

### User Story

Sebagai user, saya ingin melihat dashboard cuaca dengan tampilan modern agar informasi cuaca mudah dibaca dan nyaman dilihat.

---

# 15. Example Acceptance Criteria

✅ Cuaca utama tampil
✅ Forecast tampil
✅ CSS Modules berjalan
✅ Tidak ada style bentrok
✅ Responsive di mobile
✅ Tidak menggunakan API fetching
✅ UI modern dan clean
