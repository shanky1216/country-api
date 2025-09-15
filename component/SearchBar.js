import { useContext } from "react";
import { InputContext } from "../context/InputContext";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const SearchBar = () => {
  const {dark} = useContext(ThemeContext);
  const { searchTerm, filterTerm, handleSearchTerm, handleFilterTerm } =
    useContext(InputContext);
  const navigate = useNavigate();
  const location = useLocation();

  let content;
  if (location.pathname === "/detail") {
    content = (
      <div className="px-40 mt-16">
        <button onClick={() => navigate("/")}>back</button>
      </div>
    );
  } else if (location.pathname === "/") {
    content = (
      <nav className={`px-40 flex justify-between pt-16 ${dark ? "dark":""}`}>
        <input
          value={searchTerm}
          onChange={handleSearchTerm}
          placeholder="Search for a country"
          className={`border-2 rounded-lg p-2 w-1/2 border-gray-300 outline-none 
        bg-white text-black 
        dark:bg-gray-800 dark:text-white dark:border-gray-600 ${dark? "dark":""}`}
          type="text"
          name="searchBar"
          id="searchBar"
        />
        <select
          className={`outline-none border-2 border-gray-300 rounded-lg p-4
        bg-white text-black ${dark? "dark":""}`}
          value={filterTerm}
          onChange={handleFilterTerm}
          name="filter"
          id="filter"
        >
          <option hidden>Filter By Region</option>
          <option value="Africa">Africa</option>
          <option value="America">America</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </nav>
    );
  }

  return <>{content}</>;
};

export default SearchBar;
