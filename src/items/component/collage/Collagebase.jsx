"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";

const Collagebase = () => {
  const saveCollage = () => {
    const filename = Date.now() + 60 * 60 * 1 * 1000;
    const bonzeElement = document.getElementById("capture");
    html2canvas(bonzeElement).then((canvas) => {
      const link = document.createElement("a");
      link.download = filename + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  const collageList = ["/smile2.jpg", "/smile3.jpg", "/smile4.jpg"];

  const [col, setCol] = useState(6);
  const itemWidth = 200;
  const itemHeight = 200;
  const row = Math.ceil(collageList.length / col);
  const totalWidth = col * itemWidth;
  const totalHeight = row * itemHeight;

  return (
    <div className="p-3">
      <div className="w-[640px] grid grid-cols-3 mx-auto gap-4 mb-2.5">
        <button
          type="button"
          className="w-full bg-green-500 hover:bg-green-800 rounded-lg p-2 text-white cursor-pointer"
        >
          Hapus
        </button>
        <button
          type="button"
          className="w-full bg-blue-500 hover:bg-blue-800 rounded-lg p-2 text-white cursor-pointer"
        >
          Pilih Gambar
        </button>

        <button
          type="button"
          className="w-full bg-red-500 hover:bg-red-800 rounded-lg p-2 text-white cursor-pointer "
          onClick={saveCollage}
        >
          Save
        </button>
      </div>
      - {col} - {totalWidth} - {totalHeight}
      <div
        id="capture"
        className={`mx-auto w-[${totalWidth}px] h-[${totalHeight}px]`}
      >
        <ResizeBox
          totalWidth={totalWidth}
          totalHeight={totalHeight}
          col={col}
          itemWidth={itemWidth}
          itemHeight={itemHeight}
          collageList={collageList}
        />
      </div>
    </div>
  );
};

const ResizeBox = ({
  totalWidth,
  totalHeight,
  col,
  itemWidth,
  itemHeight,
  collageList,
}) => {
  const borderWidth = 2;
  const borderColor = [
    "bg-blue-500",
    "bg-red-500",
    "bg-green-500",
    "bg-pink-500",
  ];

  const [topShow, setTopShow] = useState(true);
  const [leftShow, setLeftShow] = useState(false);
  const [rightShow, setRightShow] = useState(false);
  const [bottomShow, setBottomShow] = useState(false);

  return (
    <div className={`w-[${totalWidth}px] h-[${totalHeight}px] relative`}>
      {/* <div
        className={`grid grid-cols-${col} w-[${totalWidth}px]  h-[${totalHeight}px] absolute z-1 top-0 left-0 right-0 bottom-0`}
      >
        {collageList?.map((collageItem, idx) => (
          <div
            key={idx}
            className={`w-[${itemWidth}px] h-[${itemHeight}px] flex relative bg-black justify-center items-center`}
          >
            <Collage width={itemWidth} height={itemWidth} src={collageItem} />
          </div>
        ))}
      </div> */}
      <div
        className={`top absolute top-0 left-0 h-${borderWidth} w-[${totalWidth}px]   z-2 cursor-row-resize ${
          topShow ? borderColor[0] : "bg-transparent"
        }`}
        onMouseOver={() => {
          setTopShow(true);
        }}
        onMouseLeave={() => {
          setTopShow(false);
        }}
      ></div>
      <div
        className={`left absolute top-0 left-0 w-${borderWidth} h-[${totalHeight}px]   z-2 cursor-col-resize ${
          leftShow ? borderColor[1] : "bg-transparent"
        }`}
        onMouseOver={() => {
          setLeftShow(true);
        }}
        onMouseLeave={() => {
          setLeftShow(false);
        }}
      ></div>
      <div
        className={`right absolute top-0  right-0 w-${borderWidth} h-[${totalHeight}px]  z-2 cursor-col-resize ${
          rightShow ? borderColor[2] : "bg-transparent"
        }`}
        onMouseOver={() => {
          setRightShow(true);
        }}
        onMouseLeave={() => {
          setRightShow(false);
        }}
      ></div>
      <div
        className={`bottom absolute bottom-0 left-0 w-[${totalWidth}px] h-${borderWidth}  z-2  cursor-row-resize ${
          bottomShow ? borderColor[3] : "bg-transparent"
        }`}
        onMouseOver={() => {
          setBottomShow(true);
        }}
        onMouseLeave={() => {
          setBottomShow(false);
        }}
      ></div>
    </div>
  );
};

const Collage = ({ width, height, src = "/haripendidikan.png" }) => {
  const collageImage = useRef(null);
  const campaignOverlay = useRef(null);
  const [scale, setScale] = useState(1.3);

  let newX = 0,
    newY = 0,
    startX = 0,
    startY = 0;

  useEffect(() => {
    campaignOverlay.current.addEventListener("mousedown", mouseDown);
  }, []);

  function mouseDown(e) {
    startX = e.clientX;
    startY = e.clientY;
    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseup", mouseUp);
  }

  function mouseMove(e) {
    newX = startX - e.clientX;
    newY = startY - e.clientY;

    startX = e.clientX;
    startY = e.clientY;

    collageImage.current.style.top =
      collageImage.current.offsetTop - newY + "px";
    collageImage.current.style.left =
      collageImage.current.offsetLeft - newX + "px";
  }

  function mouseUp(e) {
    collageImage.current.style.top =
      collageImage.current.offsetTop - newY + "px";
    collageImage.current.style.left =
      collageImage.current.offsetLeft - newX + "px";

    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);
  }

  return (
    <div className={`absolute overflow-hidden w-[${width}px] h-[${height}px]`}>
      <div className="relative">
        <Image
          ref={collageImage}
          src={src}
          width={width}
          height={height}
          alt="alt"
          className={`w-[${width}px] h-fit z-0 absolute`}
          style={{
            transform: `scale(${scale}) `,
            width: "auto",
            height: "auto",
          }}
        />
        <Image
          ref={campaignOverlay}
          src="/transparent.png"
          draggable={false}
          height={width}
          width={height}
          className={`w-[${width}px] h-[${height}px] z-6 cursor-pointer absolute`}
          alt="Top"
        />
      </div>
    </div>
  );
};

export default Collagebase;
