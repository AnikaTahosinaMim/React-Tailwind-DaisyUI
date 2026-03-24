import React from "react";

const Nav = ({ rout }) => {
  return (
    <div>
      <ul>
        <li className="p-3 hover:bg-amber-800 md:hidden">
          <a href={rout.path}>{rout.name}</a>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
