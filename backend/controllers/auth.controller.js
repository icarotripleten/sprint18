const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');


module.exports.createUser = (req, res, next) => {
    const { name, email, password, about, avatar } = req.body;

    bcrypt.hash(password, 10)
        .then((hash) => {
            User.create({
                name,
                email,
                password: hash,
                about,
                avatar
            })
                .then(user => {
                    return res.status(201).send({ message: 'Usuário criado com sucesso!' })
                })
        })
        .catch(error => {
            console.log('Erro ao tentar criar o usuário: ', error)
            return res.status(500).send({ message: error.message })
        })
}

module.exports.login = (req, res, next) => {
    const { email, password } = req.body;

    User.findOne({ email }).select('+password')
        .then((user) => {
            if (!user) {
                return res.status(401).send({ message: 'Usuário ou senha não encontrado!' })
            }

            bcrypt.compare(password, user.password)
                .then((matched) => {
                    if (!matched) {
                        return res.status(401).send({ message: 'Usuário ou senha não encontrado!' })
                    }

                    const token = jwt.sign({ _id: user._id }, 'aosdo1k2o3k12o3k12o3', { expiresIn: '2h' });

                    return res.status(200).send({ token })
                })
                .catch(error => {
                    console.log('Erro ao tentar fazer login: ', error)
                    return res.status(500).send({ message: error.message })
                })
        })
}