import { useEffect, useState } from "react";
import Search from "./components/Search";
import "./styles.css";

const BASE_URL = "";

export default function App() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  async function getRecipes() {
    console.log("API CALLED");

    const res = await fetch(`https://dummyjson.com/recipes/search?q=${input}`);
    const json = await res.json();

    setData(json.recipes);
  }

  useEffect(() => {
    if (input.length === 0) return;
    getRecipes();
  }, [input]);

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div className="App">
      <h1>Auto complete search bar</h1>
      <Search data={data} input={input} setInput={setInput} />
    </div>
  );
}
