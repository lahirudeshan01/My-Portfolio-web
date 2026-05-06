# My Portfolio Web

A personal portfolio website built with the **MERN** stack (MongoDB, Express, React, Node.js).

## Project Structure

```
My-Portfolio-web/
├── client/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProjectCard.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Projects.js
│   │   │   └── Contact.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                   # Express/Node.js backend
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/
│   │   ├── projectController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   └── contactRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/lahirudeshan01/My-Portfolio-web.git
   cd My-Portfolio-web
   ```

2. **Set up server environment variables**

   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your MongoDB URI
   ```

3. **Install all dependencies**

   ```bash
   npm run install-all
   ```

### Running the App

**Development mode** (runs both server and client concurrently):

```bash
npm run dev
```

- React client: [http://localhost:3000](http://localhost:3000)
- Express API:  [http://localhost:5000](http://localhost:5000)

**Production**:

```bash
# Build the React app
npm run build --prefix client

# Start the server
npm start
```

## API Endpoints

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | /api/projects       | Get all projects         |
| GET    | /api/projects/:id   | Get a single project     |
| POST   | /api/projects       | Create a new project     |
| PUT    | /api/projects/:id   | Update a project         |
| DELETE | /api/projects/:id   | Delete a project         |
| POST   | /api/contact        | Submit a contact message |

## Tech Stack

| Layer    | Technology                  |
|----------|-----------------------------|
| Frontend | React, React Router, Axios  |
| Backend  | Node.js, Express            |
| Database | MongoDB, Mongoose           |
