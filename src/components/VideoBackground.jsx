import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { BACKDROP_URL } from "../utils/constants";

const VideoBackground = ({ movieId, originalLanguage, backdropPath }) => {
    const trailerVideo = useSelector((store) => store.movie?.trailerVideo);

    useMovieTrailer(movieId, originalLanguage);

    return (
        <div className="absolute inset-0 bg-black">
            {trailerVideo?.key ? (
                <iframe className="h-full w-full"
                  src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
            ) : (
                backdropPath && (
                  <img src={BACKDROP_URL + backdropPath} alt="" className="h-full w-full object-cover" />
              )
            )}
        </div>
    );
};

export default VideoBackground;