"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import html2canvas from "html2canvas";
import { useState, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import { RangeSlider } from "@/items/component/RangeSlider";

export const Campaign = ({ campaign }) => {
  const fileRef = useRef();
  const campaignImage = useRef(null);
  const campaignOverlay = useRef(null);

  const [isSelected, setSelected] = useState(false);
  const [isShow, setIsShow] = useState(false);

  const [bg, setBg] = useState("/blank.jpg");
  const [content, setContent] = useState("/transparent.png");
  const [sliderValue, setSliderValue] = useState(50);

  let newX = 0,
    newY = 0,
    startX = 0,
    startY = 0;

  useEffect(() => {
    campaignOverlay.current.addEventListener("mousedown", mouseDown);
  }, []);

  const onFileChange = (e) => {
    try {
      if (e.target.files[0].size > 1024 * 1024) {
        toast.info("File Must Be Lower Than 1 Mb", {
          closeButton: true,
          position: "top-center",
          autoClose: 5000,
        });

        return;
      }

      setContent(URL.createObjectURL(e.target.files[0]));
      setSelected(true);
      setSliderValue(50);
      setBg("/white.jpg");
      campaignImage.current.style.top = "0px";
      campaignImage.current.style.left = "0px";
      e.target.value = null;
    } catch (error) {
      console.log(error);
    }
  };

  const clearBonze = () => {
    campaignOverlay.current.removeEventListener("mousedown", mouseDown);
    setSelected(false);
    setContent("/transparent.png");
    setBg("/blank.jpg");
    campaignImage.current.style.top = "0px";
    campaignImage.current.style.left = "0px";
    setSliderValue(50);
  };

  const pickBonze = () => {
    fileRef.current.click();
  };

  const saveBonze = () => {
    if (isSelected) {
      const filename = Date.now() + 60 * 60 * 1 * 1000;
      const bonzeElement = document.getElementById("capture");
      html2canvas(bonzeElement).then((canvas) => {
        const link = document.createElement("a");
        link.download = filename + ".png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      });
    } else {
      toast.info("Gambar Belum Di Pilih !!!!", {
        closeButton: true,
        position: "top-center",
        autoClose: 5000,
      });
    }
  };

  function mouseDown(e) {
    startX = e.clientX;
    startY = e.clientY;
    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseup", mouseUp);
    console.log(startX + "," + startY);
  }

  function mouseMove(e) {
    if (campaignOverlay.current) {
      newX = startX - e.clientX;
      newY = startY - e.clientY;

      startX = e.clientX;
      startY = e.clientY;

      campaignImage.current.style.top =
        campaignImage.current.offsetTop - newY + "px";
      campaignImage.current.style.left =
        campaignImage.current.offsetLeft - newX + "px";
      setIsShow(false);
    }
  }

  function mouseUp(e) {
    campaignImage.current.style.top =
      campaignImage.current.offsetTop - newY + "px";
    campaignImage.current.style.left =
      campaignImage.current.offsetLeft - newX + "px";

    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);
    setIsShow(true);
  }

  return (
    <form>
      <ToastContainer />
      <div className="w-full flex flex-col justify-between">
        <SaveButton
          clearBonze={clearBonze}
          pickBonze={pickBonze}
          saveBonze={saveBonze}
        />
        <div
          className="w-[640px] h-[640px] mx-auto"
          id="capture"
          onMouseEnter={() => setIsShow(true)}
          onMouseLeave={() => setIsShow(false)}
        >
          <div className="w-[640px] h-[640px] relative overflow-hidden ">
            <Image
              src={bg}
              height={500}
              width={500}
              className="w-[640px] h-[640px] cursor-pointer absolute z-2"
              alt="Bottom Image"
            />
            <Image
              ref={campaignImage}
              src={content}
              height={500}
              width={500}
              className="w-[640px] h-fit cursor-pointer absolute z-5"
              alt="Bonze Image"
              style={{
                transform: `scale(${sliderValue / 50}) `,
              }}
            />
            <Image
              ref={campaignOverlay}
              src={campaign?.src}
              draggable={false}
              height={500}
              width={500}
              className={`w-[640px] h-[640px] absolute z-6 ${
                isSelected ? "cursor-pointer" : ""
              }`}
              alt="Top"
            />
            <div className="mt-[540px]">
              <ZoomSlider
                isSelected={isSelected}
                isShow={isShow}
                sliderValue={sliderValue}
                setSliderValue={setSliderValue}
              />
            </div>
          </div>
        </div>
      </div>
      <input
        className="w-full p-3 text-sm  cursor-pointer hidden "
        type="file"
        ref={fileRef}
        accept="image/*"
        onChange={onFileChange}
      />
    </form>
  );
};

const SaveButton = ({ clearBonze, pickBonze, saveBonze }) => {
  return (
    <div className="w-[640px] grid grid-cols-3 mx-auto gap-4 mb-2.5">
      <button
        type="button"
        className="w-full bg-green-500 hover:bg-green-800 rounded-lg p-2 text-white cursor-pointer"
        onClick={clearBonze}
      >
        Hapus
      </button>
      <button
        type="button"
        className="w-full bg-blue-500 hover:bg-blue-800 rounded-lg p-2 text-white cursor-pointer"
        onClick={pickBonze}
      >
        Pilih Gambar
      </button>

      <button
        type="button"
        className="w-full bg-red-500 hover:bg-red-800 rounded-lg p-2 text-white cursor-pointer "
        onClick={saveBonze}
      >
        Save
      </button>
    </div>
  );
};

const ZoomSlider = ({ isSelected, isShow, sliderValue, setSliderValue }) => {
  return (
    <div
      className={`flex-col absolute z-7 text-xl mt-4 opacity-80 ${
        isSelected ? "flex" : "hidden"
      }`}
    >
      <div className={`${isShow ? "flex" : "hidden"}`}>
        <RangeSlider
          sliderValue={sliderValue}
          setSliderValue={setSliderValue}
        />
      </div>
    </div>
  );
};
