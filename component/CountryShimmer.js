import React from "react";

const Shimmer = () => {
  return (
    <>
      <div className="max-w-4xl mx-auto p-6 bg-gray-400/80 shadow-md rounded-xl mt-10 detail">
        <div className="w-64 h-40 bg-slate-300/80 mx-auto rounded-md mb-6 animate-pulse"></div>

        <div className="h-8 w-48 bg-slate-300/80 mx-auto mb-4 rounded animate-pulse"></div>
        <div className="w-full flex p-10 flex-col items-center">
          <div className="flex flex-wrap justify-between gap-4 mb-6 w-full">
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2 animate-pulse"></div>
            <div className="h-4 w-40 bg-slate-300/80 rounded mb-2"></div>
          </div>

          {/* Maps placeholder */}
          <div className="h-6 w-48 bg-slate-300/80 animate-pulse rounded mt-6"></div>
        </div>
      </div>
      ;
    </>
  );
};

export default Shimmer;
