const express = require("express");
const router = express.Router();

const { getTasks } = require("../utils/api");
const knapsack = require("../services/knapsack");

router.post("/", async (req, res) => {

    try {

        const {deptId, budgethrs} = req.body;

        const tasks = await getTasks(deptId);

        const selected = knapsack(tasks,budgethrs);

        const totalHours = selected.reduce(
            (sum, task) => sum + task.duration,
            0
        );

        const totalScore = selected.reduce(
            (sum, task) => sum + task.score,
            0
        );

        res.json({
            totalHours,
            totalScore,
            tasks: selected
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }

});

module.exports = router;