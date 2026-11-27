const express = require("express");
const cors = require("cors");
const { pool, waitForDb } = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

//middleware-компоненты
app.use(cors());
app.use(express.json());

//получение списка игр
app.get("/api/games", async (req, res) => {
    try {
        const [games] = await pool.query("select * from games");
        return res.json(games);
    } catch (error) {
        console.error(`Ошибка при получении списка игр: ${error.message}`);
        return res
            .status(500)
            .json({ error: "Произошла ошибка при получении списка игр" });
    }
});

//получение игры по Id
app.get("/api/games/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [games] = await pool.query("select * from games where id = ?", [
            id,
        ]);
        if (!games.length)
            return res.status(404).json({ error: "Игра не найдена" });
        return res.json(games[0]);
    } catch (error) {
        console.error(`Ошибка при получении игры по id: ${error.message}`);
        return res.status(500).json({
            error: "Произошла ошибка при получении игры по id",
        });
    }
});

//добавление игры
app.post("/api/games", async (req, res) => {
    const { title, publisher, genre } = req.body || {};
    if (!title || !genre || !publisher) {
        return res
            .status(400)
            .json({ error: "Название, издатель или жанр игры не переданы" });
    }
    try {
        const [result] = await pool.query(
            "insert into games(title, publisher, genre) values (?,?,?)",
            [title, publisher, genre],
        );
        //получаем игру по id добавленной в предыдущем запросе игры
        const [games] = await pool.query("select * from games where id = ?", [
            result.insertId,
        ]);
        return res.status(201).json(games[0]);
    } catch (error) {
        console.error(`Ошибка при добавлении игры: ${error.message}`);
        return res.status(500).json({
            error: "Произошла ошибка при добавлении игры",
        });
    }
});

//запуск сервера после успешного запуска mysql
(async () => {
    try {
        await waitForDb();
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
    } catch (error) {
        console.error("Невозможно запустить сервер: ", error);
        process.exit(1);
    }
})();
