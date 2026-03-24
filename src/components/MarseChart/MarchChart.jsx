import React, { use } from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const MarchChart = ({ marcePromised }) => {
  const marceApi = use(marcePromised);
  const marcedata = marceApi.data;
  const marceChart = marcedata.map((marce) => {
    const student = {
      id: marce.id,
      name: marce.name,
      physics: marce.physics,
      chemistry: marce.chemistry,
      math: marce.math,
    };
    return student;
  });
  console.log(marceChart);

  console.log(marceApi);
  return (
    <div>
      <BarChart height={500} width={800} data={marceChart}>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Bar dataKey={"math"} fill="red"></Bar>
        <Bar dataKey={"chemistry"} fill="green"></Bar>
      </BarChart>
    </div>
  );
};

export default MarchChart;
