import { useTranslation } from "react-i18next";

const VideoTitle = ({ title, overview }) => {
  
  const { t } = useTranslation();

  return (
    <div className="w-full aspect-video pt-[10%] px-6 md:px-18 absolute text-white bg-gradient-to-r from-black">
      <h1 className="text-2xl md:text-6xl font-bold">{ title }</h1>
      <p className="hidden md:inline-block py-6 text-lg w-2/4">{ overview }</p>
      <div className="my-4 md:m-0">
        <button className="bg-white text-black py-1 md:py-4 px-3 md:px-12 text-xl rounded-lg hover:bg-white/80">
          ▶️ { t("videotitle.play") }
        </button>
        <button className="hidden md:inline-block mx-2 bg-gray-500/50 text-white p-4 px-12 text-xl rounded-lg hover:bg-gray-500/80">
          { t("videotitle.moreInfo") }
        </button>
      </div>
    </div>
  );

};

export default VideoTitle;