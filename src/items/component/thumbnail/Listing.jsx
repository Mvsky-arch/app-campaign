import React from "react";
import Image from "next/image";

const Listing = ({ listing }) => {
  return (
    <div className="flex flex-col p-3 border border-slate-300 rounded-xl cursor-pointer hover:border-slate-400">
      <Image
        src={listing.src}
        width={500}
        height={500}
        alt="Property Image"
        className="rounded-lg h-full w-full"
      />
      <div className="p-2 flex flex-col">
        <span className="text-end">{listing.price}</span>
        <span className="text-lg">{listing.title}</span>
        <span>{listing.kota_kab}</span>
        <span className="text-sm mt-2">
          LT : {listing.LT} m2 - LB : {listing.LB} m2
        </span>
      </div>
    </div>
  );
};

export default Listing;
