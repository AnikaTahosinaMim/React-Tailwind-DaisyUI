import { CheckCheck } from "lucide-react";
import React from "react";

const Fretures = ({ fretures }) => {
  console.log(fretures);
  return <div>
    <p className="flex gap-3"><CheckCheck/> {fretures}</p>
  </div>;
};

export default Fretures;
