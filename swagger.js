const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Pets API',
        description: 'Read, store, edit, or delete data about pets you know.'
    },
    host: 'project-02-opa5.onrender.com',
    schemes: ['https']
};

const outputFile = './swagger.json';
const routes = ['./routes/index.js'];

swaggerAutogen(outputFile, routes, doc);
