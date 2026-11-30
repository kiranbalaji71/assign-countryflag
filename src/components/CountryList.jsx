import { useEffect, useState } from "react";

const API_URL = "https://xcountries-backend.labs.crio.do/all";

function CountryList() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    fetchCountries();
  }, []);

  return (
    <div className="container">
      <h1>Countries of the World</h1>

      <div className="countries-grid">
        {countries.map((country) => (
          <div className="country-card" key={country.abbr || country.name}>
            <img
              src={country.flag}
              alt={`${country.name} flag`}
              className="country-flag"
            />

            <p className="country-name">{country.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CountryList;
