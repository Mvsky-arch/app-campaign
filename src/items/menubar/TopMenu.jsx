import React from "react";
import Link from "next/link";
const TopMenu = () => {
  return (
    <div className="w-full flex bg-blue-500 items-center justify-center">
      <div className="w-6xl flex flex-row justify-between mx-auto p-3 ">
        <span>
          <Link href="/">
            <img src="/logo_rumah123_secondary.svg" />
          </Link>
        </span>
        <div className="flex flex-row gap-4 items-center">
          <span className="bg-white rounded-xl py-2 px-8 cursor-pointer">
            <Link href="/">Buat Campaign</Link>
          </span>
          <span className="text-slate-800 font-semibold cursor-pointer">
            <Link href="/login">Akun</Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopMenu;
