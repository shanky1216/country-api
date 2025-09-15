import React, { useContext } from "react";
import CountryCard from "../component/CountryCard";
import { InputContext } from "../context/InputContext";
import CountryListShimmer from "../component/CountryListShimmer";
import { ThemeContext } from "../context/ThemeContext";
import useWidowSize from "../hooks/useWidowSize";
import useFetch from "../hooks/useFetch";

const HomePage = () => {
  const windowSize = useWidowSize();
  const { dark } = useContext(ThemeContext);

  const { data, loading, error } = useFetch(
    [],
    "https://restcountries.com/v3.1/independent?status=true"
  );

  const { searchTerm, filterTerm } = useContext(InputContext);

  const filteredCountries = data.filter((country) => {
    const matchesSearch = searchTerm
      ? country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    const matchesFilter = filterTerm
      ? country.region.toLowerCase() === filterTerm.toLowerCase()
      : true;

    return matchesSearch && matchesFilter;
  });

  let arr = new Array(10).fill(null);

  return (
    <>
      <main
        className={`flex flex-wrap gap-10 justify-center p-16 min-h-screen ${
          dark ? "dark" : ""
        }`}
      >
        {loading && arr.map((_, index) => <CountryListShimmer key={index} />)}
        {filteredCountries.length === 0 && !loading && (
          <p className="text-center text-lg font-semibold">
            No data available.
          </p>
        )}
        {filteredCountries.map((all, index) => (
          <CountryCard key={index} {...all} state={all} />
        ))}
      </main>
    </>
  );
};

export default HomePage;
