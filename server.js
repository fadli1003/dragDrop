const { error } = require("console");
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express()
;
app.use(express.json());
app.use(express.static("public"));

// API file baru
app.post("/simpan", (req, res) => {
    const { namaFile, isi } = req.body;

    const pathFile = path.join(__dirname, "notes", namaFile + ".txt");

    fs.writeFile(pathFile, isi, (err) => {
        if(err) return res.status(500).json({ error: "Gagal menyimpan" });
        res.json({ success: true });
    });
});

app.get("/files", (req, res) => {
    const dir = path.join(__dirname, "notes");

    fs.readdir(dir, (err, files) => {
        if (err) return res.status(500).json({ error: "Gagal memuat note"});

        const data = files.map((file) => {
            const isi = fs.readFileSync(path.join(dir, file), "utf8");
            return {
                judul: file.replace(".txt", ""),
                isi: isi
            }
        });

        res.json(data);
    });
});

app.listen(3000, () => console.log("Server berjalan di http://localhost:3000"));