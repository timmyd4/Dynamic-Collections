export default function MovieRating({year, director, duration})
{
    return(
        <div>
            <h5>{year}</h5>
            <p>{director}</p>
            <p>{duration}</p>
        </div>
    )
}