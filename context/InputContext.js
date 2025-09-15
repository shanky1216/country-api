import { createContext, useState } from "react";

export const InputContext = createContext({
  searchTerm: "",
  filterTerm: "",
  handleSearchTerm: () => {},
  handleFilterTerm: () => {},
});

export default function InputContextProvider({children}) {
  const [filterValue, setFilterValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  function handleFilterTerm(e) {
    setFilterValue(e.target.value);
  }

  function handleSearchTerm(e) {
    setSearchValue(e.target.value);
  }
  const ctx = {
    searchTerm: searchValue,
    filterTerm: filterValue,
    handleSearchTerm,
    handleFilterTerm,
  };
  return <InputContext.Provider value={ctx}>{children}</InputContext.Provider>;
}
