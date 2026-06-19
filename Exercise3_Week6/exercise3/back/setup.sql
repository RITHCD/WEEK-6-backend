-- Run this in your MySQL monitor: mysql -u root -p < setup.sql

CREATE DATABASE IF NOT EXISTS week6Db;
USE week6Db;

-- Journalists table
CREATE TABLE IF NOT EXISTS journalists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  bio TEXT
);

-- Articles table with journalist_id foreign key
CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  category VARCHAR(100),
  journalist_id INT,
  FOREIGN KEY (journalist_id) REFERENCES journalists(id) ON DELETE SET NULL
);

-- Seed journalists
INSERT INTO journalists (name, email, bio) VALUES
  ('Alice Martin', 'alice@news.com', 'Frontend specialist and React enthusiast.'),
  ('Bob Chen', 'bob@news.com', 'Full-stack developer turned tech journalist.'),
  ('Clara Dupont', 'clara@news.com', 'Covers backend systems and databases.');

-- Seed articles
INSERT INTO articles (title, content, category, journalist_id) VALUES
  ('React Basics', 'Learn the fundamentals of React including components and props.', 'Frontend', 1),
  ('React Router Guide', 'Understand how to set up client-side routing with React Router.', 'Frontend', 1),
  ('Node.js and Express', 'Build REST APIs quickly using Node.js and the Express framework.', 'Backend', 2),
  ('MySQL with Node', 'Connect your Node backend to a MySQL database using mysql2.', 'Backend', 3),
  ('CSS Flexbox', 'Master CSS Flexbox layouts for responsive web design.', 'Frontend', 2),
  ('SQL JOIN Explained', 'Learn how to combine data from multiple tables using SQL JOINs.', 'Database', 3);
