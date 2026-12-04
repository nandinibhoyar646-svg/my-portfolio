CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  tech_stack VARCHAR(255),
  github_url VARCHAR(255),
  live_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, tech_stack, github_url, live_url) VALUES
('To-Do Management App',' A full-stack application to add, update and delete tasks.', 'React, Java, SpringBoot,H2', 'https://github.com/nandinibhoyar646-svg/Full-Stack-Todo-Management-App',NULL),
('Rock Paper Scissors','A simple game developed using Java.' , 'Java', 'https://github.com/nandinibhoyar646-svg/Rock_Paper_Scissor_Game', NULL),
('Connect Four', 'A two-player Connect Four game.', 'Java',  'https://github.com/nandinibhoyar646-svg/ConnectFour_Game', NULL);
