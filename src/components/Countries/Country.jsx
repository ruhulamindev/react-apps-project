import React, { useState } from "react";

const Country = ({ country, visitedhandler }) => {
    const [visited, Setvisited] = useState(false)

    const handlerVisited = () =>{
        // if(visited){
        //     Setvisited(false)
        // }
        // else{
        //     Setvisited(true)
        // }

        // Setvisited(visited ? false : true)

        Setvisited(!visited)
        visitedhandler(country)
    }

  return (
        // step-9 👇
      <div className={`card ${visited && 'card-visited'}`}>
        <h2>Country Name: {country.name.common}</h2>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <p>Region: {country.region.region}</p>
        <p>languages: {country.languages.languages.eng ? country.languages.languages.eng : "Not Available" }</p>
        <p>Area Code: {country.area.area}</p>

        <button onClick={handlerVisited}>{visited ? "Visited" : "Not Visited"}</button>
      </div>
  );
};

export default Country;
