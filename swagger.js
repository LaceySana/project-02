const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Pets API',
        description: 'Read, store, edit, or delete data about pets you know.'
    },
    host: 'localhost:3000',
    schemes: ['http']
};

const outputFile = './swagger.json';
const routes = ['./routes/index.js'];

swaggerAutogen(outputFile, routes, doc);
