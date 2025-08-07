const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 m-4 w-64">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-xl font-bold mt-2">{movie.title}</h2>
      <p className="text-gray-600 mt-1">{movie.description}</p>
      <p className="text-yellow-500 mt-1">Rating: {movie.rating}/10</p>
    </div>
  );
};

export default MovieCard;
