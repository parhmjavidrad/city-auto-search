import { useState } from "react";
import cities from "./data/country.json";

function App() {
  const [text, setText] = useState("");
  const suggestion = text ? cities.find((city) => city.startsWith(text)) : "";
  const isValidCity = cities.includes(text);

  return (
    <div className="city-field">
      <span className="city-hint" aria-hidden="true">
        {suggestion}
      </span>

      <input
        type="text"
        aria-label="اسم شهر"
        placeholder="اسم شهر"
        value={text}
        aria-invalid={text !== "" && !isValidCity}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default App;
