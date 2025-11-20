"use client";

export function RangeSlider({ sliderValue, setSliderValue }) {
  return (
    <div className="w-[640px] px-2 py-4 bg-slate-300 p-3 shadow-md dark:bg-gray-800">
      <input
        id="range"
        type="range"
        min="1"
        max="100"
        value={sliderValue}
        onChange={(e) => setSliderValue(parseInt(e.target.value))}
        className="h-4 w-[625px] cursor-pointer appearance-none rounded-full bg-gray-200 dark:bg-gray-700"
      />
    </div>
  );
}
