import React from "react";
import { Line, LineChart, XAxis, YAxis } from "recharts";
const students = [
  { id: 1, name: "Rahim", physics: 75, chemistry: 68, math: 80 },
  { id: 2, name: "Karim", physics: 60, chemistry: 70, math: 65 },
  { id: 3, name: "Ayesha", physics: 85, chemistry: 90, math: 88 },
  { id: 4, name: "Nusrat", physics: 72, chemistry: 78, math: 74 },
  { id: 5, name: "Hasan", physics: 55, chemistry: 60, math: 58 },
  { id: 6, name: "Mim", physics: 90, chemistry: 85, math: 92 },
  { id: 7, name: "Sabbir", physics: 68, chemistry: 64, math: 70 },
  { id: 8, name: "Tanvir", physics: 77, chemistry: 73, math: 79 },
  { id: 9, name: "Jannat", physics: 82, chemistry: 88, math: 84 },
  { id: 10, name: "Rafi", physics: 66, chemistry: 69, math: 72 },
];

const Chart = () => {
  return (
    <div>
      <LineChart width={800} height={500} data={students}>
        {/* <XAxis dataKey></XAxis>
         */}
         <XAxis dataKey={"name"}></XAxis>
         <YAxis></YAxis>
        <Line dataKey={"math"}></Line>
        <Line dataKey={"chemistry"}></Line>
      </LineChart>
    </div>
  );
};

export default Chart;
