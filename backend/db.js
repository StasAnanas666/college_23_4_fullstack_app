const mysql = require("mysql2/promise");

//конфиг подключения к mysql
const pool = mysql.createPool({
    host: process.env.DB_HOST || "mysql",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "apppassword",
    database: process.env.DB_NAME || "gamesdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function waitForDb(retries = 15, delayMs = 2000) {
    for (let i = 1; i <= retries; i++) {
        try {
            //попытка подключения
            const conn = await pool.getConnection();
            await conn.ping();
            conn.release();
            console.log("MySQL ready");
            return;
        } catch (error) {
            console.log(
                `MySQL not ready (${i}/${retries}): ${error.code || error.message}`,
            );
            await new Promise((r) => setTimeout(r, delayMs));
        }
    }
    throw new Error("MySQL is unreachable");
}

module.exports = { pool, waitForDb };
