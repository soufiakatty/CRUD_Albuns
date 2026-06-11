const db = require('../../database');

exports.create = (req, res) => {

    const {
        nome,
        artista,
        preco,
        estoque
    } = req.body;

    // VERIFICAR DUPLICIDADE
    db.query(
        'SELECT * FROM album WHERE nome = ?',
        [nome],
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            if (results.length > 0) {

                return res.status(400).json({
                    success: false,
                    message: 'Álbum já cadastrado'
                });
            }

            const sql = `
                INSERT INTO album
                (nome, artista, preco, estoque)
                VALUES (?, ?, ?, ?)
            `;

            db.query(
                sql,
                [nome, artista, preco, estoque],
                (err) => {

                    if (err) {

                        return res.status(500).json({
                            success: false,
                            message: 'Erro interno do servidor'
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: 'Álbum criado com sucesso!'
                    });
                }
            );
        }
    );
};

exports.getAll = (req, res) => {

    // PAGINAÇÃO
    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 5;

    const offset = (page - 1) * limit;

    const sql = `
        SELECT * FROM album
        LIMIT ? OFFSET ?
    `;

    db.query(
        sql,
        [limit, offset],
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            res.json({
                success: true,
                data: results
            });
        }
    );
};

// SEARCH
exports.search = (req, res) => {

    const { nome } = req.query;

    // VALIDAÇÃO
    if (!nome) {

        return res.status(400).json({
            success: false,
            message: 'Nome é obrigatório'
        });
    }

    const sql = `
        SELECT * FROM album
        WHERE nome LIKE ?
    `;

    db.query(
        sql,
        [`%${nome}%`],
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            res.json({
                success: true,
                data: results
            });
        }
    );
};

exports.update = (req, res) => {

    const { id } = req.params;

    const {
        nome,
        artista,
        preco,
        estoque
    } = req.body;

    const sql = `
        UPDATE album
        SET
            nome = ?,
            artista = ?,
            preco = ?,
            estoque = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [nome, artista, preco, estoque, id],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            // ID NÃO EXISTE
            if (result.affectedRows === 0) {

                return res.status(404).json({
                    success: false,
                    message: 'Álbum não encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Álbum atualizado com sucesso!'
            });
        }
    );
};

exports.remove = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM album
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            // ID NÃO EXISTE
            if (result.affectedRows === 0) {

                return res.status(404).json({
                    success: false,
                    message: 'Álbum não encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Álbum removido com sucesso!'
            });
        }
    );
};