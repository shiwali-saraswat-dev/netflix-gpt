import { useSelector } from 'react-redux';
import VideoTitle from './VideoTitle';
import VideoBackground from './VideoBackground';

const MainContainer = () => {
    const movies = useSelector(store => store.movie?.nowPlayingMovies);
    // if(movies === null) return;
    if (!movies) return;
    // console.log("movies: ", movies);

    const mainMovie = movies[0];
    // console.log("mainMovie : ", mainMovie);

    const { original_title, overview, id } = mainMovie;

    return (
        <div className="relative pt-[30%] bg-black md:pt-0">
            <VideoTitle title={original_title} overview={overview} />
            <VideoBackground movieId={id} />
            <div className="absolute bottom-0 inset-x-0 h-1/4 bg-linear-to-t from-black pointer-events-none" />
        </div>
    );
}

export default MainContainer;