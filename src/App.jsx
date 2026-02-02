import React, { useState, useEffect } from "react";
import "./css/style.css";

const App = () => {
  const [search, setSearch] = useState("");
  const [country, setCountries] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function getCountries(e) {
    try {
      e.preventDefault();
      setError("");
      const normalizedSearch = search.trim().toLowerCase();
      if (!normalizedSearch) return;
      setLoading(true);
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${normalizedSearch}?fullText=true`,
      );
      if (!res.ok) {
        throw new Error("Country not found");
      }
      const data = await res.json();
      const exactMatch = data.find(
        (item) => item.name.common.toLowerCase() === normalizedSearch,
      );
      setSearch("");
      setCountries([exactMatch]);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setSearch("");
      setError("Country not found");
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Country Info</h1>

      <form className="form-country" onSubmit={getCountries}>
        <input
          type="text"
          value={search}
          onChange={({ target }) => setSearch(target.value)}
        />
        <button>{loading ? "Loading..." : "Search"}</button>
      </form>
      {error && <p className="error-message">{error}</p>}
      {country.length === 0 && (
        <p className="nocountrytext">Search any country</p>
      )}
      <ul>
        {country.map((item) => {
          const [currencyCode, currencyData] = item.currencies
            ? Object.entries(item.currencies)[0]
            : [];
          return (
            <li className="item-country" key={item.cca2}>
              <img src={item.flags.png} alt="" />
              <h1>{item.name.common}</h1>
              <p>
                {" "}
                <strong>Region:</strong>
                {item.subregion}
              </p>
              <p>
                <strong>Capital:</strong>
                {item.capital.join(", ")}
              </p>
              <p>
                <strong>Currency:</strong>
                {currencyData.name} ({currencyCode})
              </p>
              <p>
                {" "}
                <strong>Languages:</strong>
                {Object.values(item.languages).splice(0, 5).join(", ")}
              </p>
              <p>
                <strong>Borders:</strong>{" "}
                {item.borders ? item.borders.join(", ") : "No Borders"}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default App;
