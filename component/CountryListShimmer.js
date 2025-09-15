import React from "react";

const CountryListShimmer = () => {
  return (
    <div
      className={`w-60 h-80 rounded-md shadow-2xl shadow-slate-900 cursor-pointer cardContainer`}
    >
      <div className="w-full h-1/2 rounded-t-md bg-gray-300"></div>
      <div className="flex flex-col p-4 gap-4">
        <h2 className="bg-slate-200/80 w-1/2 h-4 rounded-xl"></h2>
        <div className="flex flex-col gap-2">
          <p className="bg-slate-200/80 w-1/2 h-4 rounded-xl"></p>
          <p className="bg-slate-200/80 w-1/2 h-4 rounded-xl"></p>
          <p className="bg-slate-200/80 w-1/2 h-4 rounded-xl"></p>
        </div>
      </div>
    </div>
  );
};

export default CountryListShimmer;
