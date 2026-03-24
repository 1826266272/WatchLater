import { useState, useEffect } from "react";
import supabase from "./supabase";
import MovieCard from "./components/MovieCard";


const App = () => {

  const [ movies, setMovies ] = useState([])

  useEffect(() => {
    async function loadMovies() {
      const{ data } = await supabase
      .from("movies")
      .select("*")
      .order("added_at", { ascending : false })

      setMovies(data)
    }

    loadMovies()
  }, [])


  return(
    <>
      <section>
        <div className="Header relative p-[20px] font-bold text-[#ffd900] text-4xl ">
          <h1>Watch<span className="text-cyan-300">Later</span></h1>
        </div>
      </section>
      <section className="movie-grid">
        <div className="relative p-[20px] grid lg:grid-cols-7 md:grid-cols-5 grid-cols-2 gap-6">
          {movies.map(movie => (
            <MovieCard key={ movie.id } movie={ movie }></MovieCard>
          ))
          }
        </div>
      </section>
    </>
  );
}

export default App;