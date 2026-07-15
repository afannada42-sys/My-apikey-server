const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Mengizinkan aplikasi HTML Anda mengakses server ini
app.use(cors());
app.use(express.json());

// Database sederhana di memori server (Sementara)
let apiKeysDatabase = [
    { owner: "afandi", key: "sk_real_afandi123ActiveKey999", status: "active" }
];

// 1. Endpoint untuk mengecek apakah API Key valid atau tidak
app.get('/verify-key', (req, res) => {
    const userKey = req.query.key;

    if (!userKey) {
        return res.status(400).json({ valid: false, message: "API Key tidak boleh kosong!" });
    }

    const foundKey = apiKeysDatabase.find(item => item.key === userKey);

    if (foundKey) {
        if (foundKey.status === 'active') {
            return res.json({ valid: true, owner: foundKey.owner, message: "API Key Aktif & Valid!" });
        } else {
            return res.json({ valid: false, message: `API Key milik ${foundKey.owner} telah dinonaktifkan!` });
        }
    } else {
        return res.status(404).json({ valid: false, message: "API Key tidak terdaftar!" });
    }
});

// 2. Endpoint untuk membuat API Key baru secara online
app.post('/generate-key', (req, res) => {
    const { owner } = req.body;
    if (!owner) {
        return res.status(400).json({ error: "Nama pemilik harus diisi!" });
    }

    // Membuat key acak
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let newKey = 'sk_real_';
    for (let i = 0; i < 20; i++) {
        newKey += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const newEntry = { owner, key: newKey, status: 'active' };
    apiKeysDatabase.push(newEntry);

    res.json({ success: true, key: newKey, owner });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server API berjalan di port ${PORT}`);
});
