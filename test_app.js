const assert = require('assert');
const fastify = require('fastify')();

const server = require('./server');

fastify.register(server);

describe('Teste de API de Mitologia Grega', () => {
    it('deve retornar todos os deuses', async () => {
        const response = await fastify.inject({
            method: 'GET',
            url: '/gods'
        });
        assert.equal(response.statusCode, 200);
    });

    it('deve adicionar um novo deus', async () => {
        const response = await fastify.inject({
            method: 'POST',
            url: '/gods',
            payload: { name: 'Artemis', power: 'Deusa da caça' }
        });
        assert.equal(response.statusCode, 201);
    });
});