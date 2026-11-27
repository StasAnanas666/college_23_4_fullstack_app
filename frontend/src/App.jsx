import { useEffect, useState } from "react";
import GameForm from "./GameForm";
import GamesList from "./GamesList";

function App() {
    const [games, setGames] = useState([]);

    //загружаем список игр при первом рендере компонента
    useEffect(() => {
        fetch("/api/games")
            .then((r) => r.json())
            .then(setGames)
            .catch(setGames([]));
    }, []);

    return (
        <div className="container-fluid-">
            <div className="container">
                <h1 className="mb-4">React Games Store</h1>
                <GameForm games={games} setGames={setGames} />
                <GamesList games={games} />
            </div>
        </div>
    );
}

export default App;
