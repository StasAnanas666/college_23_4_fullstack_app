const GamesList = ({ games }) => {
    return (
        <>
            {games.length > 0 ? (
                <ul className="list-group my-4">
                    {games.map((game) => (
                        <li
                            key={game.id}
                            className="list-group-item list-group-item-dark"
                        >
                            <span className="fw-bold">Название: </span>
                            {game.title}
                            <br />
                            <span className="fw-bold">Издатель: </span>
                            {game.publisher}
                            <br />
                            <span className="fw-bold">Жанр: </span>
                            {game.genre}
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="alert alert-info my-4 text-center">
                    Каталог игр пуст!
                </div>
            )}
        </>
    );
};

export default GamesList;
