const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const conectarDB = async () => {
    try {
        await pool.getConnection();
        console.log('✅ Conexión a la Base de Datos MySQL establecida correctamente.');
    } catch (error) {
        console.error('❌ Error al conectar con la Base de Datos:', error.message);
        process.exit(1);
    }
}

module.exports = {
    pool,
    conectarDB
};