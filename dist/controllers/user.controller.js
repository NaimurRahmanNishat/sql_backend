"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUsers = void 0;
const db_1 = require("../config/db");
// 🧩 Get all users
const getUsers = async (req, res) => {
    try {
        const [rows] = await db_1.pool.query("SELECT * FROM users");
        res.json(rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
};
exports.getUsers = getUsers;
// 🧩 Create new user
const createUser = async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email)
        return res.status(400).json({ message: "Name and Email required" });
    try {
        const [result] = await db_1.pool.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);
        res.status(201).json({ id: result.insertId, name, email });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
};
exports.createUser = createUser;
// 🧩 Update user
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    try {
        await db_1.pool.query("UPDATE users SET name=?, email=? WHERE id=?", [
            name,
            email,
            id,
        ]);
        res.json({ message: "User updated" });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
};
exports.updateUser = updateUser;
// 🧩 Delete user
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await db_1.pool.query("DELETE FROM users WHERE id=?", [id]);
        res.json({ message: "User deleted" });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=user.controller.js.map