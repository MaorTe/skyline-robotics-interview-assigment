import React, { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";
export default function Home() {
  const [localData, setLocalData] = useState({});
  const url = "https://dog.ceo/api/breeds/list/all";
  const { data, loading, error } = useFetch(url);

  //const getBreeds = () {if (loading) setLocalData(getBreeds());};

  useEffect(() => {
    function getBreeds() {
      console.log("calling");
      console.log(data);
      console.log(loading);
      if (data?.message) setLocalData(data?.message);
    }
    getBreeds();
  }, [data]);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error: {error.message}</p>;

  const test = '{"name":"John", "age":30, "car":null}';
  return (
    <div>
      {/* {getBreeds()} */}
      {Object.keys(localData).forEach(function (key, index) {
        <div>{localData[key]}</div>;
      })}
      {/* {loading && data.message?.map((item) => <div key={item.id}>{item.title}</div>)} */}
      <p>No results</p>
    </div>
  );
}
