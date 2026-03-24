import React from "react";
import Fretures from "../Fretures/Fretures";

const Card = ({ data }) => {
  const { name, price, features } = data;
  return (
    <div>
      <div className="border flex flex-col h-full border-sky-400 p-3 rounded-2xl shadow-2xl mx-5 bg-sky-400">
        <h2 className="text-3xl">{name}</h2>
        <p className="text-xl">${price}</p>
        <div className="bg-sky-500 p-2 rounded-2xl flex-1">
          {features.map((fretures) => (
            <Fretures fretures={fretures}></Fretures>
          ))}
        </div>
        <button className="btn w-full mt-2">Wide</button>
      </div>
    </div>
  );
};

export default Card;
