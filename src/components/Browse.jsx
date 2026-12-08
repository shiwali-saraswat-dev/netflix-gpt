import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import Footer from "./Footer";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import GptSearch from "./GptSearch";
import { useSelector } from "react-redux";

const Browse = () => {
    const showGptSearch = useSelector((store) => store.gpt?.showGptSearch);

    // Custome hooks: genre-specific
    useNowPlayingMovies();
    usePopularMovies();
    useTopRatedMovies();
  
    return (
        <div className="min-h-screen flex flex-col bg-black">
            <Header />

            <main className="flex-1">
                { showGptSearch ? (
                    <GptSearch />
                ) : (
                    <>
                        <MainContainer />
                        <SecondaryContainer />
                    </>
                ) }
            </main>

            <Footer />
        </div>
    );
}

export default Browse;