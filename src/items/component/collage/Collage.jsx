"use client";
import React from "react";
import { useRef, useEffect } from "react";
import "@/style/collage_style.css";
import { getRandomInt } from "@/lib/AppLib";

const bg_array = [
  "pink-",
  "red-",
  "green-",
  "yellow-",
  "purple-",
  "blue-",
  "brown-",
];

const Collage = ({ width = 720, height = 960 }) => {
  const container = useRef();

  const collagePage = {
    width,
    height,
    col: [3, 4, 3],
  };

  let imageLists;
  let collageWrappers;
  let selected;

  useEffect(() => {
    container.current.style.width = collagePage.width + "px";
    container.current.style.height = collagePage.height + "px";
    dragAction();
  }, []);

  const dragAction = () => {
    imageLists = Array.from(document.getElementsByClassName("imageList"));
    collageWrappers = Array.from(
      document.getElementsByClassName("collageWrapper")
    );

    imageLists.map((imageList) => {
      imageList.addEventListener("dragstart", dragStart, true);
    });
  };

  const dragStart = (e) => {
    selected = e.target;

    collageWrappers.map((collageWrapper) => {
      collageWrapper.addEventListener("dragover", function (e) {
        e.preventDefault();
      });
    });

    collageWrappers.map((collageWrapper) => {
      collageWrapper.addEventListener("drop", function (e) {
        let clone = selected.cloneNode(true);
        clone.classList = "";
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

  return (
    <div className="flex flex-row">
      <ImageList width={width} />
      <div
        ref={container}
        className={`flex flex-row w-[70%]  justify-between 
      mx-auto border-4 border-white pink- `}
      >
        {collagePage.col.map((data, key) => {
          return (
            <div
              key={key}
              className={`col-${key} flex flex-col justify-between w-full h-full `}
            >
              <Coloumn rowNum={data} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ImageList = ({ width }) => {
  const container = useRef();

  useEffect(() => {}, []);

  return (
    <div
      ref={container}
      className="grid grid-cols-2 w-[30%] h-fit p-4 gap-4 bg-gray-500 overflow-hidden"
    >
      <div>
        <img
          src="/face2.jpg"
          className="imageList w-full h-fit  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face3.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face4.jpg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        {" "}
        <img
          src="/face5.jpg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face6.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face7.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face8.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face9.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
      <div>
        <img
          src="/face10.jpeg"
          className="imageList h-fit w-full  cursor-pointer"
          alt=""
          draggable={true}
        />
      </div>
    </div>
  );
};

const Coloumn = ({ rowNum }) => {
  const rowItems = [];
  let random = 0;

  const CollageItem = ({ idx }) => {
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

      collageItem.current.style.top =
        collageItem.current.offsetTop - newY + "px";
      collageItem.current.style.left =
        collageItem.current.offsetLeft - newX + "px";
    };

    const mouseUp = (e) => {
      document.removeEventListener("mousemove", mouseMove);
      document.removeEventListener("mouseup", mouseUp);
    };

    return (
      <div className={`row-${idx} w-full h-full relative overflow-hidden`}>
        <div className="top- w-full h-1 top-0 left-0 absolute bg-white z-1"></div>
        <div className="left- w-1 h-full top-0 left-0 absolute bg-white z-1"></div>
        <div className="right- w-1 h-full top-0 right-0 absolute bg-white z-1"></div>
        <div className="bottom- w-full h-1 bottom-0 left-0 absolute bg-white z-1"></div>
        <div
          ref={collageItem}
          className={`collageWrapper w-full h-full z-0 flex absolute`}
        ></div>
      </div>
    );
  };

  for (let i = 0; i < rowNum; i++) {
    random = getRandomInt(0, bg_array.length - 1);
    rowItems.push(<CollageItem idx={i} key={i} color={bg_array[random]} />);
  }

  return <>{rowItems}</>;
};

export default Collage;
