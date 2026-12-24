# Small Blog

A modern and responsive blog application built with React and TypeScript. Users can explore blog posts, read full articles, share their own stories, and leave comments.

## ✨ Features

- **Home Page** — Browse all available blog posts.
- **Post Details** — Open and read individual posts.
- **Comments** — View comments belonging to a specific post.
- **Add Comments** — Submit comments with username and text validation.
- **Create Posts** — Write and publish new blog posts.
- **Form Validation** — Required fields and whitespace validation.
- **Responsive Design** — Optimized for desktop and mobile screens.
- **Modern UI** — Clean editorial design with soft pink and warm neutral colors.

## 🛠️ Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hook Form
- JSON Server

## 📁 Project Structure

```text
small-blog/
├── public/
├── src/
│   ├── api/
│   │   └── axios.ts
│   ├── assets/
│   ├── components/
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── PostDetails.tsx
│   │   └── AddPost.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── db.json
├── package.json
└── vite.config.ts
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project folder

```bash
cd small-blog
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start JSON Server

Open a terminal and run:

```bash
npx json-server db.json --port 3001
```

The API will be available at:

`http://localhost:3001`

### 5. Start the development server

Open a second terminal and run:

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## 📌 Application Routes

| Route | Description |
|---|---|
| `/` | Home page with all posts |
| `/posts/:id` | Individual post and its comments |
| `/add-post` | Create a new post |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get a single post |
| POST | `/posts` | Create a post |
| GET | `/comments?postId=:id` | Get comments for a post |
| POST | `/comments` | Add a comment |

## 💾 Data Storage

JSON Server is used as a mock REST API. All posts and comments are stored in the local `db.json` file.

## 📄 License

This project was created for educational purposes.
