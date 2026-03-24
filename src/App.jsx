import { useState, useEffect } from "react";
import supabase from "./supabase";
import MovieCard from "./components/MovieCard";
import gsap from "gsap"
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP,SplitText);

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

  useGSAP(() => {

    const titleSplit = new SplitText(".Header", {
      type: "chars",
    })

    const tl = gsap.timeline();

    tl.from(titleSplit.chars, {
      xPercent: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: "elastic.out  ",
    })
    tl.from(".movie-card", {
      opacity: 0,
      duration: 1,
      ease: "expo.out",
    }, "-=0.2");

  }, []);


  return(
    <>
      <section>
        <div className="Header relative p-[20px] font-bold text-[#ffd900] text-4xl ">
          <h1>Watch<span className="text-cyan-300">Later</span></h1>
        </div>
      </section>
      <section className="movie-grid">
        <div className="movie-card relative p-[20px] grid lg:grid-cols-7 md:grid-cols-5 grid-cols-2 gap-6">
          {movies.map(movie => (
            <MovieCard key={ movie.id } movie={ movie } onClick={ () => setSelectedMovie(movie) }></MovieCard>
          ))
          }
        </div>
      </section>
    </>
  );
}

export default App;