
function MovieCard ({movies}) {


    function onFavoriteClick(){
        alert("movie has been favourited")
    }

    console.log("This is what is in movies..",movies)

 return(
<div className = "movie-card" >
    <div className = "movie-poster">
        {/* <img src={movies.url} alt={movies.title} /> */}
        <div className ="movie-overlay" >
            <button className="favorite-btn" onClick={onFavoriteClick}>🤍</button>
        </div>
    </div>
    <div className = "movie-info">
        <h3>{movies.title}</h3>
        <p>{movies.release_date}</p>
    </div>
    
</div>

    )

}

export default MovieCard