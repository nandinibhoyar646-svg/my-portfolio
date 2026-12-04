require('dotenv').config();
const path = require('path');
const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const dbUrl = process.env.JAWSDB_URL || process.env.DATABASE_URL;
const pool = dbUrl
  ? mysql.createPool(dbUrl)
  : process.env.DB_HOST
    ? mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT || 3306,
      })
    : null;

// This sample data lets the portfolio run before MySQL is configured.
const sampleProjects = [
  { id: 1,
    title: 'To-Do Management App',
    description: 'A full-stack application to add, update and delete tasks.',
    tech_stack: 'React, Java,SprinBoot,H2',
    github_url: ' https://github.com/nandinibhoyar646-svg/Full-Stack-Todo-Management-App',
    live_url:null},

  { id: 2,
    title: 'Rock Paper Scissors',
    description: 'A simple game developed using Java.',
    tech_stack: 'Java',
    github_url: 'https://github.com/nandinibhoyar646-svg/Rock_Paper_Scissor_Game',
    live_url: null },

  {     id: 3,
    title: 'Connect Four',
    description: 'A two-player Connect Four game.',
    tech_stack: 'Java',
    github_url: 'https://github.com/nandinibhoyar646-svg/ConnectFour_Game',
    live_url: null }
];

app.get('/api/projects', async (req, res) => {
  if (!pool) return res.json(sampleProjects);
  try {
    const [rows] = await pool.query('SELECT * FROM projects ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ error: 'Could not load projects' });
  }
});

// Serve the React production build when it exists.
const frontendBuild = path.join(__dirname, '..', 'dist');
app.use(express.static(frontendBuild));
app.get('*', (req, res) => res.sendFile(path.join(frontendBuild, 'index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Node server running at http://localhost:${PORT}`));
