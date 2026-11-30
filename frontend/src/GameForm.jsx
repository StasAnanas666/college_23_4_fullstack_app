import { useState } from "react";

const GameForm = ({ games, setGames }) => {
    const [title, setTitle] = useState("");
    const [publisher, setPublisher] = useState("");
    const [genre, setGenre] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("/api/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, publisher, genre }),
        })
            .then((r) => r.json())
            .then((game) => setGames([...games, game]))
            .catch(setGames(games));
    };

    return (
        <form onSubmit={handleSubmit} className="sticky-top">
            <div className="form-group my-2">
                <label htmlFor="title" className="form-label">
                    Название:{" "}
                </label>
                <input
                    type="text"
                    id="title"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>
            <div className="form-group my-2">
                <label htmlFor="publisher" className="form-label">
                    Издатель:{" "}
                </label>
                <input
                    type="text"
                    id="publisher"
                    className="form-control"
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                />
            </div>
            <div className="form-group my-2">
                <label htmlFor="genre" className="form-label">
                    Жанр:{" "}
                </label>
                <input
                    type="text"
                    id="genre"
                    className="form-control"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                />
            </div>
            <button type="submit" className="btn btn-outline-success mt-2">
                Сохранить
            </button>
        </form>
    );
};

export default GameForm;
