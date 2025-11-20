import React, { use, useState } from "react";
import Country from "./Country";

           // step-3 👇
  const Countries = ({ dataFetch }) => {
               // step-4 👇
  const loadData = use(dataFetch);
            // step-5 👇
  const countries = loadData.countries;
  
  const [visitedCount,SetvisitedCount] = useState([])

  const visitedhandler = (country) =>{
    const newVisitedCount = [...visitedCount, country]
    SetvisitedCount(newVisitedCount)
  }

  return (


    <div>
                    {/* // step-6 👇 */}
      <h2 className="h">this is Countries: {countries.length}</h2>
      <h3>Visited Countries: {visitedCount.length}</h3>
      <ol>
        {
            visitedCount.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
        }
      </ol>
      <div className="card-container">
                    {/* // step-7 👇 */}
        {countries.map((country) => (
                        // step-10 👇
          <Country key={country.cca3.cca3}
                    // step-8 👇 
          country={country} visitedhandler={visitedhandler}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
