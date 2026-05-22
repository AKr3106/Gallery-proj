# 📸 Gallery Proj

A React-based photo gallery app that fetches and displays images from the [Picsum Photos API](https://picsum.photos/). Browse through pages of beautiful, randomly curated photographs with a clean dark-themed UI.

## ✨ Features

- **Photo Grid** — Displays 21 images per page in a responsive flex-wrap layout
- **Pagination** — Navigate between pages with Previous / Next buttons and a page indicator
- **Image Links** — Click any photo to view it on its original Unsplash page (opens in a new tab)
- **Loading State** — Shows a centered "Loading..." message while images are being fetched
- **Dark Theme** — Sleek black background with white text and amber accent buttons

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Axios](https://axios-http.com/) | HTTP requests |
| [Picsum Photos API](https://picsum.photos/) | Image data source |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AKr3106/Gallery-proj.git
   cd Gallery-proj
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 📁 Project Structure

```
Gallery-proj/
├── public/
├── src/
│   ├── components/
│   │   └── Card.jsx          # Reusable photo card component
│   ├── App.jsx                # Main app with pagination logic
│   ├── index.css              # Tailwind CSS imports
│   └── main.jsx               # React entry point
├── package.json
└── vite.config.js
```

## 🔗 API

This project uses the **Picsum Photos API** to fetch random images:

```
GET https://picsum.photos/v2/list?page={page}&limit=21
```

Each image object includes:
- `download_url` — Direct image URL
- `author` — Photographer's name
- `url` — Link to the original Unsplash page

## 📖 Usage

- The gallery loads automatically on page load
- Use the **Previous** and **Next** buttons at the bottom to navigate between pages
- Click on any image to view it on Unsplash
- The Previous button is dimmed on the first page


