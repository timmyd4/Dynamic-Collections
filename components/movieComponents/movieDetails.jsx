export default function MovieDetails({year, director, duration})
{
    return(
        <div>
            <h5>{year}</h5>
            <p>{director}</p>
            <p>{duration}</p>
        </div>
    )
}