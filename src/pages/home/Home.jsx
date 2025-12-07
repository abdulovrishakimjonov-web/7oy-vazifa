import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";

const Home = () => {
  const [data, setData] = useState([]);
  const { addData } = useContext(AppContext);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/products`)
      .then((res) => setData(res.data));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {data.map((item) => (
        <div key={item.id} className="border p-4 rounded">
          <img src={item.image} className="h-[200px] mx-auto" />
          <h2 className="font-bold mt-2">{item.title}</h2>
          <p className="text-green-600">${item.price}</p>

          <button
            onClick={() => addData(item)}
            className="bg-green-600 text-white px-4 py-2 mt-2 rounded"
          >
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Home;
