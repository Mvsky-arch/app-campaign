import React from "react";
import DropdownMenu from "@/items/menuitem/DropdownMenu";

const MainMenu = () => {
  const popular_campaign = [
    "Popular Birthday",
    "Popular Anniversary",
    "Popukar Promotion",
    "Popular Graduation",
  ];
  const new_campaign = [
    "New Birthday",
    "New Anniversary",
    "New Promotion",
    "New Graduation",
  ];
  return (
    <div className="w-full bg-blue-600">
      <div className="w-6xl mx-auto text-white">
        <ul className="flex flex-row gap-6 p-2 text-sm font-light">
          <li>
            <DropdownMenu
              title="Popular Campaign"
              link="#"
              content={<Links links={popular_campaign} />}
              id={0}
            />
          </li>
          <li>
            <DropdownMenu
              title="New Campaign"
              link="#"
              content={<Links links={new_campaign} />}
              id={1}
            />
          </li>
          <li>
            <DropdownMenu
              title="Collage"
              link="/collage"
              content={null}
              id={2}
            />
          </li>
        </ul>
      </div>
    </div>
  );
};

const Links = ({ links }) => {
  return (
    <ul className="w-[480px] h-full border-x border-0.5 border-slate-300 bg-gray-100">
      {links.map((link, idx) => (
        <li
          key={idx}
          className="p-3 border-b border-0.5 border-slate-300  cursor-pointer hover:bg-slate-200"
        >
          {link}
        </li>
      ))}
    </ul>
  );
};

export default MainMenu;
