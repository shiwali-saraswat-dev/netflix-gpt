import { useSelector } from 'react-redux';
import VideoTitle from './VideoTitle';
import VideoBackground from './VideoBackground';
import MainContainerShimmer from './MainContainerShimmer';

const MainContainer = () => {
    const movies = useSelector(store => store.movie?.nowPlayingMovies);
    if (!movies) return <MainContainerShimmer />;   // null = still loading
    if (!movies.length) return null;       // [] = loaded, but nothing to show
    
    const mainMovie = movies[0];

    const { original_title, overview, id } = mainMovie;

    return (
        <div className="bg-black pt-[30%] md:pt-0">
            <div className="relative w-full aspect-video overflow-hidden">
                <VideoTitle title={ original_title } overview={ overview } />
                <VideoBackground movieId={ id } />
                <div className="absolute bottom-0 inset-x-0 h-1/4 bg-linear-to-t from-black pointer-events-none" />
            </div>
        </div>
    );
}

export default MainContainer;