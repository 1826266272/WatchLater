
const MovieCard = ({ movie }) => {
    return(
        <>
            <div className="relative flex items-center justify-center flex-col">
                <div>
                    <img src={movie.poster} alt= {movie.title} className="w-full h-full object-cover rounded-[20px]"/>
                </div>
                <div className="pb-[10px]">
                    <h3 className="text-cyan-100 text-lg font-extrabold">{movie.title}</h3>
                    <p className="text-yellow-400 font-extrabold text-sm">{movie.rating}</p>
                </div>
            </div>
        </>
    );
}

export default MovieCard