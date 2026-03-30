import MovieCard from "../components/MovieCard";
import './Home.css'
import {useState, useEffect} from 'react';
import {  getPopularMovies, searchMovies } from "../services/api";
function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError]= useState(null);
    const [loading, setLoading] = useState(true);
    const handleSearch = async (e)=>{
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if(loading) return;
        setLoading(true)
        try{
            const searchMovie = await searchMovies(searchQuery);
            setMovies(searchMovie);
            setError(null)
        }catch (err){
            console.log(err);
            setError("Failed to search movies...");
        }finally{
            setLoading(false);
        }
        setSearchQuery("");
    }
    useEffect(()=>{
        const loadingPopularMovies = async ()=>{
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }catch (err){
                console.log(err);
                setError("Some error was catched...");
            }finally{
                setLoading(false)
            }
        }
        loadingPopularMovies();
    }, [])
    
    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input onChange={(e)=>{setSearchQuery(e.target.value)}} value={searchQuery} className="search-input" placeholder="Search for..." type="text" />
                <button className="search-button" type="submit">Search</button>
            </form>
            <div className="movies-grid">
            {error && (<div className="error_panel">{error}</div>)}
            {loading ? (<div className="loading_panel"><p>Loading...</p></div>):
            (movies.map((movie)=>movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard movie={movie} key={movie.id}/>))}
            </div>
        </div>
    )
}

export default Home