import { Request, Response } from "express";
import { pool } from "../config/db";

// Define User interface
interface IUser {
  id?: number;
  name: string;
  email: string;
}

// 🧩 Get all users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

// 🧩 Create new user
export const createUser = async (req: Request, res: Response) => {
  const { name, email }: IUser = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and Email required" });

  try {
    const [result]: any = await pool.query(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name, email]
    );
    res.status(201).json({ id: result.insertId, name, email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

// 🧩 Update user
export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email }: IUser = req.body;

  try {
    await pool.query("UPDATE users SET name=?, email=? WHERE id=?", [
      name,
      email,
      id,
    ]);
    res.json({ message: "User updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

// 🧩 Delete user
export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM users WHERE id=?", [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};
