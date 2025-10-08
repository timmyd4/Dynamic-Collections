import data from "../data.js";

import MovieRating from "./moiveComponents/movieRating.jsx";
import MovieDetails from "./moiveComponents/movieDetails.jsx";

export default function Card()
{   
    function renderMovies()
    {
        return (
        data.map((x) => (
            <div className="card-container">
                <div  key={x.title}>
                    <h2 className="title-text">{x.title}</h2>
                    <h3>{x.genre}</h3>
                    <MovieDetails
                        year={x.year}
                        director={x.director}
                        duration={x.duration}
                    />
                    <MovieRating
                        rating={x.rating}
                        isFeatured={x.isFeatured}
                    />
                </div>
            </div>
        )))
    }
    
    return(
        <div className="container">
            {renderMovies()}
        </div>
    )
}