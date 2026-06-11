const db = require('../../database');

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

exports.register = (req, res) => {

    const { email, senha } = req.body;

    // VALIDAÇÃO
    if (!email || !senha) {

        return res.status(400).json({
            success: false,
            message: 'Email e senha são obrigatórios'
        });
    }

    // VERIFICA SE EMAIL JÁ EXISTE
    db.query(
        'SELECT * FROM usuario WHERE email = ?',
        [email],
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
                    message: 'Email já cadastrado'
                });
            }

            // CRIPTOGRAFAR SENHA
            const hash = bcrypt.hashSync(senha, 10);

            // INSERIR USUÁRIO
            db.query(
                'INSERT INTO usuario (email, senha) VALUES (?, ?)',
                [email, hash],
                (err) => {

                    if (err) {

                        return res.status(500).json({
                            success: false,
                            message: 'Erro interno do servidor'
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: 'Usuário criado com sucesso!'
                    });
                }
            );
        }
    );
};

exports.login = (req, res) => {

    const { email, senha } = req.body;

    // VALIDAÇÃO
    if (!email || !senha) {

        return res.status(400).json({
            success: false,
            message: 'Email e senha são obrigatórios'
        });
    }

    db.query(
        'SELECT * FROM usuario WHERE email = ?',
        [email],
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Erro interno do servidor'
                });
            }

            // USUÁRIO NÃO EXISTE
            if (results.length === 0) {

                return res.status(404).json({
                    success: false,
                    message: 'Usuário não encontrado'
                });
            }

            const user = results[0];

            // VERIFICAR SENHA
            const senhaOk = bcrypt.compareSync(
                senha,
                user.senha
            );

            if (!senhaOk) {

                return res.status(401).json({
                    success: false,
                    message: 'Senha inválida'
                });
            }

            // GERAR TOKEN
            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '1h'
                }
            );

            res.json({
                success: true,
                token
            });
        }
    );
};