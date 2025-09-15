import React, { useContext, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import Shimmer from "../component/CountryShimmer";
import { ThemeContext } from "../context/ThemeContext";
import useFetch from "../hooks/useFetch";

const DetailPage = () => {
  const { name } = useParams();
  const location = useLocation();
  const { dark } = useContext(ThemeContext);
  const { data, loading, error } = useFetch(
    [],
    `https://restcountries.com/v3.1/name/${name}`
  );

  let country = location.state || data?.[0];
  console.log(data);

  if (error) {
    return <p className="text-red-500 text-center mt-10">{error}</p>;
  }

  if (loading || !country || country.length === 0) {
    return <Shimmer />;
  }

  return (
    <main
      className={`w-full h-screen mx-auto p-6 bg-white pt-10 ${
        dark ? "dark" : ""
      }`}
    >
      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        className="w-64 h-auto mx-auto rounded-md mb-6"
      />

      {/* Name */}
      <h1 className="text-3xl font-bold text-center mb-4">
        {country.name.common}
      </h1>

      {/* Basic info */}
      <div className="w-full flex p-10 flex-col items-center">
        <div className="flex flex-wrap justify-between gap-4 mb-6">
          <p>
            <strong>Official Name:</strong> {country.name.official}
          </p>
          <p>
            <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
          </p>
          <p>
            <strong>Region:</strong> {country.region}
          </p>
          <p>
            <strong>Subregion:</strong> {country.subregion || "N/A"}
          </p>
          <p>
            <strong>Population:</strong> {country.population.toLocaleString()}
          </p>
          <p>
            <strong>Area:</strong> {country.area.toLocaleString()} km²
          </p>
          <p>
            <strong>Languages:</strong>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>
          <p>
            <strong>Currencies:</strong>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((c) => c.name)
                  .join(", ")
              : "N/A"}
          </p>
        </div>

        {/* Maps */}
        <div className="mt-6">
          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            View on Google Maps
          </a>
        </div>
      </div>
    </main>
  );
};

export default DetailPage;
