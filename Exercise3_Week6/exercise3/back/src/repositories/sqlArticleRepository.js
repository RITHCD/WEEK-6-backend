import { pool } from "../utils/database.js";

// Get all articles joined with journalist name
export async function getArticles() {
  const [rows] = await pool.query(`
    SELECT articles.*, journalists.name AS journalist_name
    FROM articles
    LEFT JOIN journalists ON articles.journalist_id = journalists.id
  `);
  return rows;
}

// Get one article by ID, joined with journalist info
export async function getArticleById(id) {
  const [rows] = await pool.query(`
    SELECT articles.*, 
           journalists.name AS journalist_name,
           journalists.email AS journalist_email,
           journalists.bio AS journalist_bio
    FROM articles
    LEFT JOIN journalists ON articles.journalist_id = journalists.id
    WHERE articles.id = ?
  `, [id]);
  return rows[0] || null;
}

// Create a new article
export async function createArticle(article) {
  const { title, content, category, journalist_id } = article;
  const [result] = await pool.query(
    "INSERT INTO articles (title, content, category, journalist_id) VALUES (?, ?, ?, ?)",
    [title, content, category, journalist_id]
  );
  return getArticleById(result.insertId);
}

// Update an article by ID
export async function updateArticle(id, updatedData) {
  const { title, content, category, journalist_id } = updatedData;
  const [result] = await pool.query(
    "UPDATE articles SET title = ?, content = ?, category = ?, journalist_id = ? WHERE id = ?",
    [title, content, category, journalist_id, id]
  );
  if (result.affectedRows === 0) return null;
  return getArticleById(id);
}

// Delete an article by ID
export async function deleteArticle(id) {
  const [result] = await pool.query("DELETE FROM articles WHERE id = ?", [id]);
  return result.affectedRows > 0;
}

// Get all articles by a specific journalist ID (with journalist info)
export async function getArticlesByJournalistId(journalistId) {
  const [rows] = await pool.query(`
    SELECT articles.*, journalists.name AS journalist_name,
           journalists.email AS journalist_email,
           journalists.bio AS journalist_bio
    FROM articles
    LEFT JOIN journalists ON articles.journalist_id = journalists.id
    WHERE journalists.id = ?
  `, [journalistId]);
  return rows;
}
