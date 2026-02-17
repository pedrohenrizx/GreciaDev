# API de Mitologia Grega

Esta é uma API leve e eficiente para acessar informações sobre deuses da mitologia grega. A API foi desenvolvida utilizando Node.js e Fastify, visando velocidade e facilidade de manutenção. Ela permite que aplicativos web e móveis interajam com dados relacionados à mitologia grega de maneira rápida e segura.

A arquitetura da API foi desenhada para facilitar a adição de novos deuses, bem como a busca e filtragem de informações. As informações sobre cada deus incluem nome e poder, permitindo uma ampla gama de consultas e manipulações. Além de ser uma ferramenta para desenvolvedores, a API também serve como um recurso educacional para aqueles que desejam aprender mais sobre mitologia grega.

## Tecnologias Utilizadas
- Node.js
- Fastify
- Fastify Swagger
- Joi
- JSON Web Token (JWT)

## Endpoints

### `GET /gods`
Retorna uma lista de todos os deuses da mitologia grega.

### `POST /gods`
Adiciona um novo deus na lista, requerendo `name` e `power`.

### `GET /gods/search`
Permite filtrar deuses por `name` e `power`.

### Autenticação
A API utiliza JWT para autenticação. Um token deve ser enviado no cabeçalho Authorization.

## Como Executar a API
1. **Clone o repositório**:
   ```
   git clone [URL_DO_REPOSITORIO]
   cd mitologia-grega-api
   ```

2. **Instale as dependências**:
   ```
   npm install
   ```

3. **Configure as variáveis de ambiente em um arquivo **`.env`**:
   ```
   JWT_SECRET=secreta
   ```

4. **Inicie a API**:
   ```
   npm start
   ```

5. **Acesse a API**: Abra o navegador e vá para `http://localhost:3000/gods`.