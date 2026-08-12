import { useState } from "react";
import { FiSearch } from "react-icons/fi";

import "./SearchBar.css";

function SearchBar({ setCity }) {

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");


  // =========================
  // SEARCH
  // =========================

  const handleSearch = (e) => {

    e.preventDefault();

    // Remove spaces at beginning/end
    // and replace multiple spaces with one
    const newCity = search
      .trim()
      .replace(/\s+/g, " ");


    // =========================
    // EMPTY INPUT
    // =========================

    if (!newCity) {

      setError("Please enter a city");

      return;
    }


    // =========================
    // CLEAR ERROR
    // =========================

    setError("");


    // =========================
    // SEND CITY TO APP
    // =========================

    setCity(newCity);


    // =========================
    // CLEAR INPUT
    // =========================

    setSearch("");
  };


  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    const value = e.target.value;

    setSearch(value);

    // Remove error when user starts typing
    if (error) {
      setError("");
    }
  };


  return (

    <div className="search-wrapper">

      {/* =====================
          SEARCH FORM
      ===================== */}

      <form
        className="search-bar"
        onSubmit={handleSearch}
      >

        <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={handleChange}
          autoComplete="off"
        />


        {/* =====================
            SEARCH BUTTON
        ===================== */}

        <button
          type="submit"
          className="search-button"
          aria-label="Search city"
        >
          <FiSearch />
        </button>

      </form>


      {/* =====================
          ERROR
      ===================== */}

      {error && (

        <p className="search-error">
          ⚠️ {error}
        </p>

      )}

    </div>

  );
}

export default SearchBar;