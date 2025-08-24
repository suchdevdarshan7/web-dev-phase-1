import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { MovieContext } from '../context/MovieContext';

const MovieCard = () => {

  const {id} = useParams();
  const [movie,setMovie] = useState({});
   const [background, setBackground] = useState("");
  const [showBackdrop, setShowBackdrop] = useState(true); // toggle flag

  const {addToCart } = useContext(MovieContext);
  
  
  const navigate = useNavigate();

  
  async function getMovies(id){
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=678319482a6027eba50f9739f692f93d&language=en-US`)
    const data = await response.json()
    setMovie(data)
    setBackground(`https://image.tmdb.org/t/p/original${data.backdrop_path}`);
    console.log(data)
  }

    useEffect(()=>{
      getMovies(id)
    },[])

     useEffect(() => {
    if (!movie.backdrop_path || !movie.poster_path) return;

    const interval = setInterval(() => {
      setShowBackdrop((prev) => !prev);
      setBackground(
        showBackdrop
          ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
          : `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
      );
    }, 5000);

    return () => clearInterval(interval); // cleanup
  }, [movie, showBackdrop]);

  return (

    <>

    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6" onClick={()=> navigate('/')}>
  <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 9-3 3m0 0 3 3m-3-3h7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>

  <div
   style={{ backgroundImage: `url(${background})` }}
    className="h-screen w-screen bg-cover bg-center bg-no-repeat"
  >

    <div className="">
      <h1 className="card-title text-4xl" style={{"color":"black"}}>{movie.title}</h1>
      <p className='card-body text-xl text-slate-200' style={{"color":"grey"}}>Overview: {movie.overview}</p>
      <button className='btn btn-warning' onClick={()=> addToCart(movie)}>Add To Favourites</button>
    </div>
  </div>

  </>
);

}

export default MovieCard