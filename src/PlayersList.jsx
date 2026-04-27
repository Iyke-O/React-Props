import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-gray-800">
        Football Players
      </h1>

      <div className="flex flex-wrap justify-center gap-8">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </div>
    </div>
  );
}

export default PlayersList;