require('dotenv').config();

const app = require('./app');
const sequelize = require('./config/connection');
const seedBooks = require('./seedBooks');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection established');

        await sequelize.sync({ force: false });
        console.log('Database synced successfully');

        await seedBooks();

        app.listen(PORT, () => {
            console.log(`Server listening at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exitCode = 1;
    }
}

startServer();