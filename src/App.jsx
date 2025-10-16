import { useState, useEffect } from "react";

function ThemeSwitcher() {
  const getSavedTheme = () => {
    const saved = localStorage.getItem("theme");
    return saved ? JSON.parse(saved) : false;
  };
  const [dark, setDark] = useState(getSavedTheme);
  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(dark));
  }, [dark]);
  const pageStyle = {
    backgroundColor: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#000",
    height: "100vh",
    textAlign: "center",
    paddingTop: "100px",
    transition: "0.3s",
  };
  return (
    <div style={pageStyle}>
      <h1>{dark ? "Dark Theme" : "Light Theme"}</h1>
      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
export default ThemeSwitcher;