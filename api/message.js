
const { app } = require('@azure/functions');

app.http('message', {
    methods: ['GET'],
    authLevel: 'anonymous',

    handler: async (request, context) => {
        return {
            jsonBody: {
                message: 'Hello from Azure Functions!',
                status: 'Success',
                technology: 'Serverless Computing'
            }
        };
    }
});
