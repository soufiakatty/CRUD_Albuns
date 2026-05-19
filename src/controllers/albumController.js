const db = require('../database');

exports.create = (req, res) => {
    const { nome, artista, preco, estoque } = req.body;

    const sql = `
        INSERT INTO album (nome, artista, preco, estoque)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [nome, artista, preco, estoque], (err) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json({ message: "Álbum criado com sucesso!" });
    });
};

exports.getAll = (req, res) => {
    const sql = "SELECT * FROM album";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json(results);
    });
};

exports.update = (req, res) => {
    const { id } = req.params;
    const { nome, artista, preco, estoque } = req.body;

    const sql = `
        UPDATE album
        SET nome = ?, artista = ?, preco = ?, estoque = ?
        WHERE id = ?
    `;

    db.query(sql, [nome, artista, preco, estoque, id], (err) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json({ message: "Álbum atualizado com sucesso!" });
    });
};

exports.remove = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM album WHERE id = ?";

    db.query(sql, [id], (err) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json({ message: "Álbum removido com sucesso!" });
    });
};