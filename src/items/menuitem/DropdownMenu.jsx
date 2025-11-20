"use client";

import Link from "next/link";
import { useState } from "react";
import { IoLocation } from "react-icons/io5";

const DropdownMenu = ({ title, link, content, id }) => {
  const collapse = () => {
    const content = document.getElementById(`content-${id}`);
    content.style.maxHeight = "0";
  };

  const expand = () => {
    const content = document.getElementById(`content-${id}`);
    content.style.maxHeight = "800px";
  };

  return (
    <div>
      <div
        className="cursor-pointer hover:bg-white hover:text-black p-2 rounded-lg"
        onMouseLeave={() => {
          collapse();
        }}
        onMouseEnter={() => {
          expand();
        }}
      >
        <a href={link}>{title}</a>
      </div>

      <div
        id={`content-${id}`}
        className={`max-h-0 overflow-hidden transition-all duration-500 ease-in-out w-full flex-col absolute z-50  text-gray-800 shadow-xs left-0 top-[101px]`}
        onMouseLeave={() => {
          collapse();
        }}
        onMouseEnter={() => {
          expand();
        }}
      >
        <div className={`h-4 bg-transparent`}></div>
        <div className={`w-full  bg-gray-100`}>
          <div className="w-6xl mx-auto flex flex-row">
            <div>{content}</div>
            <div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DropdownMenu;
