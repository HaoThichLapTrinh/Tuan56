import { useState } from "react";
import classNames from "classnames";
import "../styles/main.scss";

export default function ToggleButton() {
  const [dark, setDark] = useState(false);

  const buttonClass = classNames("btn", {
    "btn-dark": dark,
    "btn-light": !dark,
  });

  return (
    <div className={dark ? "dark-mode" : ""}>
      <h1>Day 3: classnames + Sass mixins 💅</h1>
      <button className={buttonClass} onClick={() => setDark(!dark)}>
        {dark ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌙"}
      </button>
    </div>
  );
}
