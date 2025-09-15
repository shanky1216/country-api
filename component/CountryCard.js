import React from "react";
import { Link } from "react-router-dom";

const CountryCard = (props) => {

  const {capital, population, region, flags, name, state} = props;
  const {common} = name;

  return (
    <Link to={`/${common}`} className={`w-60 h-80 rounded-md shadow-2xl shadow-slate-900 cursor-pointer cardContainer hover:scale-110`} state={state}>
      <div className="w-full h-1/2 rounded-t-md">
        <img className="image" src={flags.png} alt={flags.alt} />
      </div>
      <div className="p-4">
        <h2 className="text-gray-700 font-bold text-xl">{common}</h2>
        <div >
          <p>
            <b>Population:</b>
            <span>{population}</span>
          </p>
          <p>
            <b>Region:</b>
            <span>{region}</span>
          </p>
          <p>
            <b>Capital:</b>
            <span>{capital[0]}</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
