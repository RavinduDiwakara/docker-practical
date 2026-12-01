# Docker Practical

This repository contains four hands-on Docker projects. The first three show how to run individual applications in containers. The fourth uses Docker Compose to run a React frontend, an Express API, and a MongoDB database together.

## Projects

| Project | What you can do |
| --- | --- |
| [JavaScript console app](./containterize-simple-javaScript-application/) | Run a JavaScript program in a container and read its output in the terminal. |
| [Node.js posts API](./containerize-nodeapplication/) | Fetch posts from JSONPlaceholder through an Express API. |
| [React task manager](./containerize-react-application/) | Add tasks, assign priorities, and mark tasks as complete. |
| [Full-stack user list](./containerize-full-application/) | Create users through an API, save them in MongoDB, and view them in React. |

## Getting started

Install Git and start Docker Desktop, or use Docker Engine with the Compose plugin. Clone the repository and enter the project folder.

```sh
git clone https://github.com/RavinduDiwakara/docker-practical.git
cd docker-practical
```

Start each exercise from the `docker-practical` folder.

## 1. Run the JavaScript console app

```sh
docker build -t practical-js ./containterize-simple-javaScript-application
docker run --rm practical-js
```

The program prints `Hello, World!` and the sum of 90 and 880 (`970`). The container exits when the program finishes.

## 2. Run the Node.js posts API

```sh
docker build -t practical-posts ./containerize-nodeapplication
docker run --rm -p 5001:5000 practical-posts
```

Open [all posts](http://localhost:5001/posts) to see the first 20 posts, or open [post 1](http://localhost:5001/posts/1) to see a single post. The API needs internet access to fetch data from JSONPlaceholder.

Press `Ctrl+C` to stop the container.

## 3. Run the React task manager

```sh
docker build -f ./containerize-react-application/dockerfile -t practical-tasks ./containerize-react-application
docker run --rm -p 5173:5173 practical-tasks
```

Open [the task manager](http://localhost:5173). Add a task, select its category and priority, and mark it as complete. Refreshing the page restores the sample tasks because the app stores changes in React state.

Press `Ctrl+C` to stop the container.

## 4. Run the full-stack user list

From the repository root, enter the full-stack project folder and start all three services.

```sh
cd containerize-full-application
docker compose up --build -d
docker compose ps -a
```

Check the `STATUS` column for each service.

| Service | Purpose | Local address |
| --- | --- | --- |
| `client` | Displays the user list in React | [localhost:3000](http://localhost:3000) |
| `api` | Reads and writes users through Express | [localhost:5000/api/users](http://localhost:5000/api/users) |
| `mongo` | Stores user records in MongoDB | `mongodb://localhost:27017/dockerize_db` |

### Add your first user

Open the frontend. A fresh database shows **No users found...**. Run this command in PowerShell to create a user through the API.

```powershell
Invoke-RestMethod -Method Post -Uri 'http://localhost:5000/api/users' -ContentType 'application/json' -Body '{"name":"Ravindu","age":23}'
```

Refresh [the user list](http://localhost:3000). You should see **Ravindu - 23**. Open [the users API](http://localhost:5000/api/users) to view the same record as JSON.

### API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/users` | Retrieve all users. |
| `POST` | `/api/users` | Create a user with a name and numeric age. |
| `PUT` | `/api/users/:id` | Update a user's name and age. Replace `:id` with the record's `_id`. |

### Check logs

If a service exits or the user list fails to load, check the logs from the `containerize-full-application` folder.

```sh
docker compose logs client api mongo
```

The API starts listening after it connects to MongoDB. If the API exited because MongoDB was still starting, run `docker compose up -d api` once the database is ready.

### Stop the application

```sh
docker compose down
```

The `mongo_data` volume keeps saved users available the next time you start the application.
