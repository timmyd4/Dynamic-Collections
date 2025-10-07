export default function MovieDetails({rating, isFeatured})
{
    return(
        <div>
            <p>Rating: {rating} </p>
            {isFeatured && <strong>⭐ Featured Movie</strong>}
        </div>
    )
}