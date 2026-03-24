import { Suspense } from "react";
import "./App.css";
import Daisy from "./components/DaisyNav/Daisy";
import Navbar from "./components/Navbar/Navbar";
import Option from "./components/Option/Option";
import Chart from "./components/Chart/Chart";
import axios from "axios";
import MarchChart from "./components/MarseChart/MarchChart";

const optionData = fetch("data.json").then((res) => res.json());
const marcePromised = axios.get("rechart.json");

function App() {
  return (
    <>
      <header>
        <Daisy></Daisy>
        <Navbar></Navbar>
      </header>
      <main>
        <Suspense>
          <Option optionData={optionData}></Option>
        </Suspense>
        <Chart></Chart>
        <Suspense fallback={<h2>Loading</h2>}>
          <MarchChart marcePromised={marcePromised}></MarchChart>
        </Suspense>
      </main>
    </>
  );
}

export default App;
