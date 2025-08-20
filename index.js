const express = require('express');
const affirmations = require('./affirmation');

const app = express();
const PORT = 3000;

app.get('/:category', (req, res) => {
    const { category } = req.params;
    const selected = affirmations[category.toLowerCase()];

    if (!selected) {
        return res.status(404).json({
            error: `Category '${category}' not found.`,
            available_categories: Object.keys(affirmations)
        });
    }

    const message = selected[Math.floor(Math.random() * selected.length)];
    res.json({ "for you": message });
});

app.get('/', (req, res) => {
    res.json({
        message: "Welcome to the Affirmation API",
        usage: "/:category",
        available_categories: Object.keys(affirmations)
    });
});

app.listen(PORT, () => {
    console.log(`Affirmation API is running at http://localhost:${PORT}`);
});
