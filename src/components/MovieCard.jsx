import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath }) => {

    if (!posterPath) return null;

    return (
        <img src={IMG_CDN_URL + posterPath} alt={"Movie_Poster"+posterPath} 
        className="w-full aspect-[2/3] object-cover rounded" />
    );
};

export default MovieCard;