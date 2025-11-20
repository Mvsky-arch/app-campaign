"use client";
import React, { useState } from "react";
import { useEffect, useRef } from "react";
import { ImageList } from "@/items/component/Item";
import "@/style/customcollage.css";

import html2canvas from "html2canvas";

const CustomCollage = ({ collageTemplate }) => {
  const container = useRef();

  let collageWrappers;

  useEffect(() => {
    container.current.style.width = collageTemplate.width + "px";
    dragAction();
  }, []);

  const dragAction = () => {
    const imageLists = Array.from(document.getElementsByClassName("imageList"));
    collageWrappers = Array.from(
      document.getElementsByClassName("collageWrapper")
    );

    imageLists.map((imageList) => {
      imageList.addEventListener("dragstart", dragStart, true);
    });
  };

  const dragStart = (e) => {
    const selected = e.target;

    collageWrappers.map((collageWrapper) => {
      collageWrapper.addEventListener("dragover", function (e) {
        e.preventDefault();
      });
    });

    collageWrappers.map((collageWrapper) => {
      collageWrapper.addEventListener("drop", function (e) {
        let clone = selected.cloneNode(true);
        console.log(clone);
        clone.classList = "imageList w-full h-fit object-cover cursor-pointer ";
        clone.style.transform = "scale(1.2)";
        clone.addEventListener("dragstart", function (e) {
          e.preventDefault();
        });
        collageWrapper.innerHTML = "";
        collageWrapper.appendChild(clone);
        collageWrapper.style.top = "0px";
        collageWrapper.style.left = "0px";
      });
    });
  };

  const saveCollage = () => {
    const filename = Date.now() + 60 * 60 * 1 * 1000;
    const collageElement = document.getElementById("capture");
    html2canvas(collageElement).then((canvas) => {
      const link = document.createElement("a");
      link.download = filename + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  const clearCollage = () => {
    const collageList = Array.from(
      document.getElementsByClassName("collageWrapper")
    );

    collageList.map((collage) => {
      collage.innerHTML = "";
    });
  };

  return (
    <div ref={container} className="mx-auto flex flex-col gap-4">
      <ImageList />
      <SaveButton clearCollage={clearCollage} saveCollage={saveCollage} />
      <ColloumnBaseCollage collageTemplate={collageTemplate} />;
    </div>
  );
};

const SaveButton = ({ clearCollage = () => {}, saveCollage = () => {} }) => {
  return (
    <div className="w-[640px] grid grid-cols-2 mx-auto gap-4 mb-2.5">
      <button
        type="button"
        className="w-full bg-green-500 hover:bg-green-800 rounded-lg p-2 text-white cursor-pointer"
        onClick={clearCollage}
      >
        Hapus
      </button>

      <button
        type="button"
        className="w-full bg-red-500 hover:bg-red-800 rounded-lg p-2 text-white cursor-pointer "
        onClick={saveCollage}
      >
        Save
      </button>
    </div>
  );
};

const ColloumnBaseCollage = ({ collageTemplate }) => {
  const container = useRef();

  useEffect(() => {
    container.current.style.width = collageTemplate.width + "px";
    container.current.style.height = collageTemplate.height + "px";
    container.current.className =
      container.current.className + " " + collageTemplate.bg_color;
  }, []);

  return (
    <div
      id="capture"
      ref={container}
      className="mx-auto flex flex-row justify-between"
    >
      {collageTemplate?.col.map((kol, idx) => {
        return (
          <Colloumn
            width={kol.width}
            bg_color={"bg-white"}
            key={idx}
            row={kol.row}
          />
        );
      })}
    </div>
  );
};

const Colloumn = ({ bg_color, width, row }) => {
  const container = useRef();

  useEffect(() => {
    container.current.style.width = width + "%";
  }, []);

  return (
    <div
      ref={container}
      className={`flex flex-col items-center justify-center ${bg_color} h-full`}
    >
      {row?.map((bar, idx) => {
        return (
          <Row
            height={bar.height}
            bg_color={bar.bg_color}
            col={bar.col}
            key={idx}
          />
        );
      })}
    </div>
  );
};

const Row = ({ height, bg_color, col }) => {
  const container = useRef();

  useEffect(() => {
    container.current.style.height = height + "%";
    console.log(container.current.style.height);
  }, []);

  return (
    <div ref={container} className={`${bg_color} w-full flex flex-row`}>
      {col ? (
        <>
          {col?.map((kol, idx) => {
            return (
              <Colloumn
                key={idx}
                width={kol.width}
                bg_color={"bg-white"}
                row={kol.row}
              />
            );
          })}
        </>
      ) : (
        <div className="flex justify-center items-center w-full h-full">
          <CollageItem border={5} />
        </div>
      )}
    </div>
  );
};

const CollageItem = () => {
  const collageItem = useRef();

  let newX = 0,
    newY = 0,
    startX = 0,
    startY = 0;

  useEffect(() => {
    collageItem.current.addEventListener("mousedown", mouseDown);
  }, []);

  const mouseDown = (e) => {
    startX = e.clientX;
    startY = e.clientY;

    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseup", mouseUp);
  };

  const mouseMove = (e) => {
    newX = startX - e.clientX;
    newY = startY - e.clientY;

    startX = e.clientX;
    startY = e.clientY;

    collageItem.current.style.top = collageItem.current.offsetTop - newY + "px";
    collageItem.current.style.left =
      collageItem.current.offsetLeft - newX + "px";
  };

  const mouseUp = (e) => {
    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);
  };

  return (
    <div className={`w-full h-full relative overflow-hidden`}>
      <div
        ref={collageItem}
        className={`collageWrapper w-full h-full z-0 flex absolute p-2`}
      ></div>
      <div
        className={`top- w-full h-[5px] top-0 left-0 absolute bg-white z-1`}
      ></div>
      <div
        className={`left- w-[5px] h-full top-0 left-0 absolute bg-white z-1`}
      ></div>
      <div
        className={`right- w-[5px] h-full top-0 right-0 absolute bg-white z-1`}
      ></div>
      <div
        className={`bottom- w-full h-[5px] bottom-0 left-0 absolute bg-white z-1`}
      ></div>
    </div>
  );
};

export default CustomCollage;
