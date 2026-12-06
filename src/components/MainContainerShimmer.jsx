import Shimmer from "./Shimmer";

const MainContainerShimmer = () => (
  <div className="bg-black pt-[30%] md:pt-0" aria-busy="true">
    <div className="relative w-full aspect-video overflow-hidden bg-black">
      <div className="absolute inset-0 pt-[10%] px-6 md:px-18">
        {/* Title */}
        <Shimmer className="h-8 md:h-16 w-3/4 md:w-1/2" />

        {/* Description lines */}
        <div className="hidden md:block py-6 w-2/4 space-y-3">
          <Shimmer className="h-4 w-full" />
          <Shimmer className="h-4 w-11/12" />
          <Shimmer className="h-4 w-3/4" />
        </div>

        {/* Buttons */}
        <div className="my-4 md:m-0 flex gap-2">
          <Shimmer className="h-10 md:h-14 w-24 md:w-48 rounded-lg" />
          <Shimmer className="hidden md:block h-14 w-48 rounded-lg" />
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-1/4 bg-linear-to-t from-black pointer-events-none" />
    </div>
  </div>
);

export default MainContainerShimmer;