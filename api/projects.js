
const mysql = require('mysql2/promise');

const sampleProjects = [
  {
    id: 1,
    title: 'To-Do Management App',
    description: 'A full-stack application to add, update and delete tasks.',
    tech_stack: 'React, Java, Spring Boot, H2',
    github_url: 'https://github.com/nandinibhoyar646-svg/Full-Stack-Todo-Management-App',
    live_url: null
  },
  {
    id: 2,
    title: 'Rock Paper Scissors',
    description: 'A simple game developed using Java.',
    tech_stack: 'Java',
    github_url: 'https://github.com/nandinibhoyar646-svg/Rock_Paper_Scissor_Game',
    live_url: null
  },
  {
    id: 3,
    title: 'Connect Four',
    description: 'A two-player Connect Four game.',
    tech_stack: 'Java',
    github_url: 'https://github.com/nandinibhoyar646-svg/ConnectFour_Game',
    live_url: null
  }
];

let pool;

if (process.env.DB_HOST) {
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306)
  });
}

module.exports = async (req, res) => {
  try {
    if (!pool) {
      return res.status(200).json(sampleProjects);
    }

    const [rows] = await pool.query(
      'SELECT * FROM projects ORDER BY id DESC'
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error('Database error:', error.message);
    return res.status(500).json({
      error: 'Could not load projects'
    });
  }
};
