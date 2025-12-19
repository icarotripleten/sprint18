require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const { errors } = require('celebrate');

const authRoute = require('./routes/auth.route');
const userRoute = require('./routes/user.route');
const errorMiddleware = require('./middlewares/error.middleware');
const { requestLogger, errorLogger } = require('./middlewares/logger.middleware');

const app = express();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log('Conectado ao banco de dados com sucesso!');
    })
    .catch(error => console.log(`Erro ao tentar conectar no banco de dados: ${error}`))

app.use(express.json());

app.use(requestLogger);

app.use(authRoute);
app.use(userRoute);

app.use(errorLogger);

app.use(errors());
app.use(errorMiddleware);

module.exports = app;
