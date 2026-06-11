module.exports = (req, res, next) => {

    const {
        nome,
        artista,
        preco,
        estoque
    } = req.body;

    // CAMPOS OBRIGATÓRIOS
    if (!nome || !artista || preco == null || estoque == null) {

        return res.status(400).json({
            success: false,
            message: 'Campos obrigatórios'
        });
    }

    // TIPO DO PREÇO
    if (typeof preco !== 'number') {

        return res.status(400).json({
            success: false,
            message: 'Preço deve ser número'
        });
    }

    // PREÇO INVÁLIDO
    if (preco <= 0) {

        return res.status(400).json({
            success: false,
            message: 'Preço inválido'
        });
    }

    // ESTOQUE
    if (!Number.isInteger(estoque) || estoque < 0) {

        return res.status(400).json({
            success: false,
            message: 'Estoque inválido'
        });
    }

    next();
};