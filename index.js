import App from "./App";
import InputContextProvider from "./context/InputContext.js";
import ThemeContextProvider from "./context/ThemeContext.js";

const { createRoot } = require("react-dom/client");

const root = createRoot(document.querySelector("#root"));

root.render(
  <ThemeContextProvider>
    <InputContextProvider>
      <App />
    </InputContextProvider>
  </ThemeContextProvider>
);
