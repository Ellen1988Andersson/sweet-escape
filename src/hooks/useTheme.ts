import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function useTheme() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error("useTheme must be used within ThemeContextProvider");
  }

  return themeContext;
}

export default useTheme;