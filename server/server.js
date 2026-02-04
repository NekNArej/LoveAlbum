const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Раздаём статику (index.html, images и т.д.)
app.use(express.static(__dirname));

app.get('/api/images', (req, res) => {
    const dir = path.join(__dirname, 'images');

    fs.readdir(dir, (err, files) => {
        if (err) {
            return res.json([]);
        }

        const allowed = /\.(jpg|jpeg|png|webp|gif|mp4|webm)$/i;

        const media = files
            .filter(f => allowed.test(f))
            .sort((a, b) => a.localeCompare(b, 'ru'));

        res.json(media);
    });
});

app.listen(PORT, () => {
    console.log(`💗 Server running on port ${PORT}`);
});
