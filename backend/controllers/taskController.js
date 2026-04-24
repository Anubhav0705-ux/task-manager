const db = require("../config/db");

exports.createTask = async (req, res) => {
  const { title, description = "", due_date = null, status = "pending", priority = "medium", category = "general" } = req.body;
  if (!title) return res.status(400).json({ message: "Title required" });

  try {
    const [result] = await db.query(
      "INSERT INTO tasks (user_id, title, description, due_date, status, priority, category) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [req.userId, title, description, due_date, status, priority, category]
    );
    const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTasks = async (req, res) => {
  const { status, priority, category, search } = req.query;
  let sql = "SELECT * FROM tasks WHERE user_id = ?";
  const params = [req.userId];

  if (status) { sql += " AND status = ?"; params.push(status); }
  if (priority) { sql += " AND priority = ?"; params.push(priority); }
  if (category) { sql += " AND category = ?"; params.push(category); }
  if (search) { sql += " AND (title LIKE ? OR description LIKE ?)"; params.push(`%${search}%`, `%${search}%`); }

  sql += " ORDER BY created_at DESC";

  try {
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, due_date, status, priority, category } = req.body;

  try {
    const [check] = await db.query("SELECT id FROM tasks WHERE id = ? AND user_id = ?", [id, req.userId]);
    if (check.length === 0) return res.status(404).json({ message: "Task not found" });

    await db.query(
      "UPDATE tasks SET title=?, description=?, due_date=?, status=?, priority=?, category=? WHERE id=? AND user_id=?",
      [title, description, due_date, status, priority, category, id, req.userId]
    );
    const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM tasks WHERE id=? AND user_id=?", [id, req.userId]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleStatus = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query("SELECT status FROM tasks WHERE id=? AND user_id=?", [id, req.userId]);
    if (rows.length === 0) return res.status(404).json({ message: "Task not found" });
    const newStatus = rows[0].status === "completed" ? "pending" : "completed";
    await db.query("UPDATE tasks SET status=? WHERE id=? AND user_id=?", [newStatus, id, req.userId]);
    res.json({ status: newStatus });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
