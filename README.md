# Portfolio (React + Node.js)

## Run now without SQL

1. Install Node.js (version 18 or newer).
2. Open this project folder in VS Code.
3. Open Terminal in VS Code.
4. Run `npm install` once.
5. Run `npm run dev`.
6. Open the Vite address shown in the terminal, usually http://localhost:5173.

The React frontend runs through Vite. Node/Express runs on port 3000 and returns sample project data. MySQL is not required yet.

## Build and run as one Node server

Run `npm run build`, then `npm start`, and open http://localhost:3000.

## Connect MySQL later

1. Install and open MySQL Workbench and connect to your local MySQL server.
2. Create a database: `CREATE DATABASE portfolio;`
3. In Workbench, choose File > Open SQL Script and select `schema.sql` from this folder.
4. Select the `portfolio` schema (or run `USE portfolio;` before the script) and click the lightning bolt Execute button.
5. Copy `.env.example` to a new file named `.env`.
6. Fill in your MySQL password in `.env`.
7. Restart the Node server.

Do not upload your `.env` file or database password to GitHub.
