const express = require('express');

const router = express.Router()

let tasks = [];
let currentId = 1;

router.post("/tasks", (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Thiếu title" });
        }

        const existingTask = tasks.find(
            t => t.title.toLowerCase() === title.toLowerCase()
        );

        if (existingTask) {
            return res.status(409).json({
                message: "Task đã tồn tại"
            });
        }

        const newTask = {
            id: currentId++,
            title,
            completed: false,
        };

        tasks.push(newTask);

        res.status(201).json(newTask);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Lỗi" });
    }
})

router.get("/tasks", async (req, res) => {
    try {
        res.json(tasks);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Lỗi" });
    }
})

router.get("/tasks/:id", (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const task = tasks.find(t => t.id === id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Lỗi" });
    }
});

router.put("/tasks/:id", (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        const { title, completed } = req.body;

        const task = tasks.find(t => t.id === id);

        if (!task) {
            return res.status(404).json({ message: "Task không tồn tại" });
        }

        if (title !== undefined) {
            const isDuplicate = tasks.some(
                t =>
                    t.id !== id &&
                    t.title.trim().toLowerCase() === title.trim().toLowerCase()
            );

            if (isDuplicate) {
                return res.status(409).json({
                    message: "Task title đã tồn tại"
                });
            }

            task.title = title;
        }

        if (completed !== undefined) task.completed = completed;

        res.json(task);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Lỗi" });
    }

});

router.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task không tồn tại" });
    }

    tasks.splice(index, 1);

    res.json({ message: "Task deleted successfully" });
});


module.exports = router