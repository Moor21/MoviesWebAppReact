import './MovieCard.css'
function MovieCard({movie}){
    function favorite_click(){
        alert("Clicked")
    }
    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img className="movie_poster_img" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="poster_overlay">
                    <button onClick={favorite_click} className="favorite-btn">❤️</button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.released_date}</p>
            </div>
        </div>
    )
}
export default MovieCard