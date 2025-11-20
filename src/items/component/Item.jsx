"use client";
import { useRef } from "react";
import { useEffect } from "react";

export const ImageList = () => {
  const container = useRef();

  useEffect(() => {}, []);

  return (
    <div
      ref={container}
      className="flex flex-row mx-auto max-w-[1000px] h-fit p-4 gap-4 bg-gray-500 overflow-hidden"
    >
      <div>
        <img
          src="/face2.jpg"
          className="imageList w-fit h-[100px] cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face3.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face4.jpg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        {" "}
        <img
          src="/face5.jpg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg "
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face6.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg "
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face7.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face8.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face9.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face10.jpeg"
          className="imageList h-[100px] w-fit  cursor-pointer rounded-lg"
          alt=""
          draggable={true}
        />
      </div>
    </div>
  );
};
