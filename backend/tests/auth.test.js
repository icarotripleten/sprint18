const supertest = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

const request = supertest(app);

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
        .then(() => {
            console.log('Conectado ao banco de dados de testes com sucesso!');
        })
        .catch(error => console.log(`Erro ao tentar conectar no banco de dados de testes: ${error}`))
});

afterAll(async () => {
    await mongoose.disconnect();
});

describe('Testes de autenticação', () => {
    test('Deve registrar um novo usuário', async () => {
        const response = await request.post('/signup').send({
            email: 'test8@gmail.com',
            password: '123456',
            name: 'Teste User',
        })

        console.log(response.body);

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("Usuário criado com sucesso!");
    });


    test('Deve falhar no login com credenciais inválidas', async () => {
        const response = await request.post('/signin').send({
            email: 'test@gmail.com',
            password: '12345',
        })

        expect(response.status).toBe(401);
    });

    test('Deve logar com sucesso', async () => {
        const response = await request.post('/signin').send({
            email: 'test8@gmail.com',
            password: '123456',
        })

        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
    });
})