# 🎬 Cinema Diary

Cinema Diary is a personal movie collection app where users can keep track of movies they have watched, want to watch, or have not finished yet.

I built this project to practice building a full-stack application with Next.js, working with a database, server-side form handling, validation, and reusable React components.

## Features

- Add movies to a personal collection
- Edit and delete existing movies
- Track movie status:
  - Want to watch
  - Not finished
  - Watched
- Select up to three genres per movie
- Add director, cast, release year, and duration
- Rate movies from 1 to 5 stars
- Track how many times a movie has been watched
- Add personal notes
- Add a movie poster via URL
- Server-side form validation
- Validation errors are displayed next to the relevant fields
- Form values are preserved when validation fails
- Responsive interface for different screen sizes

## Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Prisma**
- **SQLite**
- **Zod**
- **better-sqlite3**
- **Lucide React**

## How It Works

The application uses Next.js Server Actions for creating, updating, and deleting movies.

Form data is validated on the server using Zod before it is written to the database.

Prisma is used as the ORM and SQLite is used as the local database.

Movies and genres have a relational structure, allowing each movie to have multiple genres while preventing duplicate genre assignments.

## Screenshots

## Home

![Home page](./screenshots/home.png)
src\screenshots\home.png

### Movie Collection

![Movie collection](./screenshots/collection.png)

### Add a Movie

![Add movie form](./screenshots/addMovie_1.png)
![Add movie form](./screenshots/addMovie_2.png)

### Movie Details

![Movie details](./screenshots/movieDetail.png)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Sinatchka/cinema-diary.git
cd cinema-diary
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./prisma/dev.db"
```

### 4. Set up the database

Apply the existing Prisma migrations:

```bash
npx prisma migrate dev
```

Generate the Prisma Client:

```bash
npx prisma generate
```

### 5. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Available Commands

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Generates the Prisma Client and creates a production build.

```bash
npm run start
```

Starts the production build.

```bash
npm run lint
```

Runs ESLint.

## What I Practiced

While building Cinema Diary, I worked with:

- Next.js App Router
- React components and state
- TypeScript
- Server Actions
- Form handling
- Server-side validation with Zod
- Prisma ORM
- SQLite databases
- Database relations
- CRUD operations
- Responsive UI development
- Error handling and user-friendly validation

## Future Improvements

Possible additions in the future:

- Search and filtering
- Sorting options
- Poster/movie API integration
- User accounts
- Deployment with a hosted database
