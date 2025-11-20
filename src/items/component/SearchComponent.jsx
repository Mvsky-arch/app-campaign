import React from "react";
import { IoSearch } from "react-icons/io5";
const SearchComponent = () => {
  return (
    <div className="w-full mt-8">
      <div className="flex flex-col bg-blue-600 p-3 w-6xl mx-auto items-center rounded-lg text-white gap-2">
        <span className="text-3xl mt-2">
          Jual Beli dan Sewa Property Jadi Mudah
        </span>
        <ul className="flex flex-row gap-8 text-base mt-4">
          <li>Di Jual</li>
          <li>Di Sewa</li>
          <li>Property Baru</li>
        </ul>
        <div className="w-full flex flex-row justify-between items-center bg-white p-2 rounded-lg gap-3">
          <IoSearch className="text-3xl text-gray-500" />
          <div className="w-full flex flex-row justify-between items-center gap-2">
            <input
              type="text"
              className="w-full p-2 text-gray-700 border border-slate-300 rounded-md"
              placeholder="Lokasi atau daerah atau wilayah "
            />
            <button className="bg-blue-800 p-2 w-48 rounded-lg cursor-pointer">
              Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchComponent;
