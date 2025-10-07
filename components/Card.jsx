import data from "../data.js";

import MovieDetails from "./moiveComponents/movieDetails.jsx";
import MovieRating from "./moiveComponents/movieRating.jsx";

export default function Card()
{   
    function renderMovies()
    {
        return (
        data.map((x) => (
            <div key={x.title}>
                <h2>{x.title}</h2>
                <h3>{x.genre}</h3>
                <MovieRating
                    year={x.year}
                    director={x.director}
                    duration={x.duration}
                />
                <MovieDetails
                    rating={x.rating}
                    isFeatured={x.isFeatured}
                />
            </div>
        )))
    }
    
    return(
        <div>
            {renderMovies()}
        </div>
    )
}