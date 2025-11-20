import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

function App() {
  // step-1
  const dataFetch = fetch("https://openapi.programming-hero.com/api/all")
  .then((res) => res.json());

  return (
    <>
      <Suspense fallback={<p>Data Loading...</p>}>
                      {/* // step-2 👇*/}
        <Countries dataFetch={dataFetch}></Countries>
      </Suspense>
    </>
  );
}

export default App;
