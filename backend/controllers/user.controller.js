const User = require('../models/user.model');
const NotFoundError = require('../errors/notFoundError');


module.exports.findUser = (req, res, next) => {
    req.user._id = '694496ab0e2f2bedbaf8fc02'
    const { _id: id } = req.user;

    console.log('id: ', id);

    User.findById(id).select('-password')
        .then((user) => {
            if (!user) {
                throw new NotFoundError('Usuário não encontrado!');
            }

            res.send(user);
        })
        .catch(next)
}