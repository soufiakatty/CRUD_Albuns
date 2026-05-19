const db = require('../database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = (req, res) => {
    const { email, senha } = req.body;

    const hash = bcrypt.hashSync(senha, 10);

    db.query(
        'INSERT INTO usuario (email, senha) VALUES (?, ?)',
        [email, hash],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Usuário criado!" });
        }
    );
};

exports.login = (req, res) => {
    const { email, senha } = req.body;

    db.query(
        'SELECT * FROM usuario WHERE email = ?',
        [email],
        (err, results) => {

            const user = results[0];

            const senhaOk = bcrypt.compareSync(senha, user.senha);

            if (!senhaOk) {
                return res.status(401).json({ message: "Senha inválida" });
            }

            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            res.json({ token });
        }
    );
};