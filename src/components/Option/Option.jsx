import React, { use } from "react";
import Card from "../Card/Card";
import DaisyPrice from "../DaisyPrice/DaisyPrice";

const Option = ({ optionData }) => {
  const dataJson = use(optionData);
  console.log(dataJson);
  return (
    <div>
      <h2>Get our Membership</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* {dataJson.map((data) => (
          <Card data={data}></Card>
        ))} */}
        {dataJson.map((daisydata) => (
          <DaisyPrice daisydata={daisydata}></DaisyPrice>
        ))}
      </div>
    </div>
  );
};

export default Option;
