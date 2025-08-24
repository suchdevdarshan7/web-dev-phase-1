import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { MovieContext } from "./context/MovieContext";

const App = () => {
  const navigate = useNavigate();
  const { movies, loading, searchMovies, addToCart } = useContext(MovieContext);

  const [movieName, setMovieName] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false);

  function handleClick() {
    setButtonClicked(true);
    searchMovies(movieName);
  }

  return (
    <div className="mb-10 p-4">
      {/* Search Box */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          onChange={(e) => setMovieName(e.target.value)}
          value={movieName}
          placeholder="Search for a movie..."
          className="input input-bordered w-full"
        />

        <button className="btn btn-primary" onClick={()=> navigate('/cart')}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg>

        </button>

        <button onClick={handleClick} className="btn btn-primary">
          Search
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center my-6">
          <span className="loading loading-spinner loading-md"></span>
        </div>
      )}

      {/* Movie Grid */}
      <main className="grid grid-cols-6 gap-6">
        {movies.map((el) => (
          <div
            key={el.id}
            className="flex flex-col transform transition duration-300 ease-in-out hover:scale-110 cursor-pointer"
            onDoubleClick={() => navigate(`/${el.id}`)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w300/${
                el.poster_path || el.backdrop_path
              }`}
              alt={el.title}
              className="rounded-xl shadow-lg"
            />
            <h1 className="mt-2 text-center text-sm font-semibold">
              {el.title}
            </h1>
          </div>
        ))}

        {/* No Results */}
        {movies.length === 0 && buttonClicked && !loading && (
          <p className="col-span-6 text-center text-red-500">
            No results found
          </p>
        )}
      </main>
    </div>
  );
};

export default App;
