import { Link } from "react-router-dom";
import useTheme from "../hooks/useTheme";

const Header = () => {
  const { dark, handleDarkMode } = useTheme();

  return (
    <header className={`flex justify-between sticky top-0 px-4 h-16 items-center ${dark ? "dark":""} shadow-2xl z-10`}>
      <Link to="/"><h2 className="text-2xl font-bold">Where in the world?</h2></Link>
      <button onClick={handleDarkMode} className="bg-transparent text-3xl font-bold cursor-pointer">
        {!dark ? "🌙" : "☀️"}
      </button>
    </header>
  );
};

export default Header;
