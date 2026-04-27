function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown Nationality",
  jerseyNumber = 0,
  age = 0,
  imageUrl = "https://via.placeholder.com/300x250?text=Player+Image",
}) {
  return (
    <div
      className="w-72 overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
      style={{
        border: "1px solid #e5e7eb",
      }}
    >
      <img
        src={imageUrl}
        alt={name}
        className="h-64 w-full object-cover"
      />

      <div className="p-5">
        <h2 className="mb-3 text-2xl font-bold text-gray-800">
          {name}
        </h2>

        <p className="mb-2 text-gray-600">
          <span className="font-semibold text-gray-800">Team:</span> {team}
        </p>

        <p className="mb-2 text-gray-600">
          <span className="font-semibold text-gray-800">Nationality:</span>{" "}
          {nationality}
        </p>

        <p className="mb-2 text-gray-600">
          <span className="font-semibold text-gray-800">Jersey Number:</span>{" "}
          {jerseyNumber}
        </p>

        <p className="text-gray-600">
          <span className="font-semibold text-gray-800">Age:</span> {age}
        </p>
      </div>
    </div>
  );
}

export default Player;