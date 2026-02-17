const fastify = require('fastify')({ logger: true });
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const swagger = require('fastify-swagger');

// Configuração do Swagger
fastify.register(swagger, {
    routePrefix: '/documentation',
    swagger: {
        info: { title: 'API de Mitologia Grega', version: '1.0.0' },
        tags: [ { name: 'deuses', description: 'Deuses da mitologia grega' } ]
    },
    exposeRoute: true
});

// Middleware de autenticação
fastify.addHook('preValidation', async (request, reply) => {
    const token = request.headers['authorization'];
    if (!token) {
        return reply.status(401).send({ message: 'Token não fornecido.' });
    }
    try {
        request.user = jwt.verify(token, 'secreta');
    } catch (err) {
        return reply.status(403).send({ message: 'Token inválido.' });
    }
});

// Esquema de validação com Joi
const schema = Joi.object({
    name: Joi.string().required(),
    power: Joi.string().required()
});

// Tratamento de erros
fastify.setErrorHandler((error, request, reply) => {
    reply.status(500).send({ message: 'Ocorreu um erro.', error: error.message });
});

// Novas rotas
fastify.post('/gods', { schema: { body: schema } }, async (request, reply) => {
    const newGod = request.body;
    myths.push(newGod);  
    return reply.status(201).send(newGod);
});

// Endpoint para filtro
fastify.get('/gods/search', async (request, reply) => {
    const { name, power } = request.query;
    const filteredMyths = myths.filter(m => {
        return (!name || m.name.includes(name)) && (!power || m.power.includes(power));
    });
    return filteredMyths;
});

// Dados da mitologia grega
const myths = [
    { id: 1, name: 'Zeus', power: 'Deus do céu e trovão' },
    { id: 2, name: 'Hera', power: 'Deusa do casamento e da família' },
    { id: 3, name: 'Poseidon', power: 'Deus do mar' },
    { id: 4, name: 'Atena', power: 'Deusa da sabedoria e da guerra' },
    { id: 5, name: 'Hades', power: 'Deus do submundo' }
];

// Rotas
fastify.get('/gods', async (request, reply) => {
    return myths;
});

fastify.get('/gods/:id', async (request, reply) => {
    const god = myths.find(m => m.id === parseInt(request.params.id));
    if (!god) {
        return reply.status(404).send({ message: 'Deus não encontrado' });
    }
    return god;
});

// Iniciar o servidor
const start = async () => {
    try {
        await fastify.listen(3000);
        fastify.log.info(`Servidor rodando em http://localhost:3000`);
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();