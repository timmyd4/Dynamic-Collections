# Dynamic Collections 🎬

A React application for browsing a curated movie collection, displaying film details like director, runtime, and public ratings — built with fully custom React components.

---

## Features

- Browse a curated collection of movies with key details
- View director, runtime, and public audience ratings per film
- Mark and track favorite movies with a custom-built favorites component
- All UI components built from scratch — no component libraries
- Local data-driven architecture via `data.js` — no backend required

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI |
| Vite | Build tool & dev server |
| JavaScript | App logic & data handling |
| CSS | Custom styling |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/timmyd4/Dynamic-Collections.git
cd Dynamic-Collections

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

## Project Structure

```
Dynamic-Collections/
├── components/       # Custom React components
├── src/              # Source files
├── public/           # Static assets
├── data.js           # Local movie dataset
├── index.jsx         # React root
├── index.css         # Global styles
└── index.html        # HTML entry point
```

## What I Learned

- Building reusable, custom React components without relying on UI libraries
- Passing and managing data through props across a component tree
- Structuring a data-driven React app using a local data file
- Handling user interactions like favoriting items with React state

## Author

**Timothy** — [GitHub](https://github.com/timmyd4)

---

*Built with React + Vite.*
