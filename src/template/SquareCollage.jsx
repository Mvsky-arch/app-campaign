const width = 800;
const height = 650;
export const Frame4x4 = {
  width,
  height,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 100 / 4,
      bg_color: "bg-blue-300",
      row: [
        { height: 100 / 4, bg_color: "bg-red-100" },
        { height: 100 / 4, bg_color: "bg-red-200" },
        { height: 100 / 4, bg_color: "bg-red-300" },
        { height: 100 / 4, bg_color: "bg-red-400" },
      ],
    },
    {
      width: 100 / 2,
      bg_color: "bg-blue-400",
      row: [
        {
          height: 100 / 4,
          bg_color: "bg-green-100",
          col: [
            {
              width: 100 / 2,
              bg_color: "bg-pink-500",
              row: [{ height: 100, bg_color: "bg-purple-400" }],
            },
            {
              width: 100 / 2,
              bg_color: "bg-purple-500",
              row: [{ height: 100, bg_color: "bg-purple-200" }],
            },
            ,
          ],
        },
        { height: 100 / 2, bg_color: "bg-green-200" },
        {
          height: 100 / 4,
          bg_color: "bg-green-300",
          col: [
            {
              width: 100 / 2,
              bg_color: "bg-pink-500",
              row: [{ height: 100, bg_color: "bg-purple-200" }],
            },
            {
              width: 100 / 2,
              bg_color: "bg-purple-500",
              row: [{ height: 100, bg_color: "bg-purple-400" }],
            },
            ,
          ],
        },
      ],
    },
    {
      width: 100 / 4,
      bg_color: "bg-blue-200",
      row: [
        { height: 100 / 4, bg_color: "bg-red-100" },
        { height: 100 / 4, bg_color: "bg-red-200" },
        { height: 100 / 4, bg_color: "bg-red-300" },
        { height: 100 / 4, bg_color: "bg-red-400" },
      ],
    },
  ],
};

export const Square3x3 = {
  width,
  height,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 100 / 3,
      bg_color: "bg-blue-300",
      row: [
        { height: 100 / 3, bg_color: "bg-red-100" },
        { height: 100 / 3, bg_color: "bg-red-200" },
        { height: 100 / 3, bg_color: "bg-red-300" },
      ],
    },
    {
      width: 100 / 3,
      bg_color: "bg-blue-400",
      row: [
        { height: 100 / 3, bg_color: "bg-green-100" },
        { height: 100 / 3, bg_color: "bg-green-200" },
        { height: 100 / 3, bg_color: "bg-green-300" },
      ],
    },
    {
      width: 100 / 3,
      bg_color: "bg-blue-200",
      row: [
        { height: 100 / 3, bg_color: "bg-pink-100" },
        { height: 100 / 3, bg_color: "bg-pink-200" },
        { height: 100 / 3, bg_color: "bg-pink-300" },
      ],
    },
  ],
};

export const Square3x2 = {
  width,
  height,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 100 / 3,
      bg_color: "bg-blue-300",
      row: [
        { height: 100 / 2, bg_color: "bg-red-100" },
        { height: 100 / 2, bg_color: "bg-red-200" },
      ],
    },
    {
      width: 100 / 3,
      bg_color: "bg-blue-400",
      row: [
        { height: 100 / 2, bg_color: "bg-green-100" },
        { height: 100 / 2, bg_color: "bg-green-200" },
      ],
    },
    {
      width: 100 / 3,
      bg_color: "bg-blue-200",
      row: [
        { height: 100 / 2, bg_color: "bg-pink-100" },
        { height: 100 / 2, bg_color: "bg-pink-200" },
      ],
    },
  ],
};

export const Square2x3 = {
  width,
  height,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 100 / 2,
      bg_color: "bg-blue-300",
      row: [
        { height: 100 / 3, bg_color: "bg-red-100" },
        { height: 100 / 3, bg_color: "bg-red-200" },
        { height: 100 / 3, bg_color: "bg-red-300" },
      ],
    },
    {
      width: 100 / 2,
      bg_color: "bg-blue-400",
      row: [
        { height: 100 / 3, bg_color: "bg-green-100" },
        { height: 100 / 3, bg_color: "bg-green-200" },
        { height: 100 / 3, bg_color: "bg-green-300" },
      ],
    },
  ],
};

const bg_color = "bg-black";
export const SquareInner2x2 = {
  width,
  height,
  bg_color,
  col: [
    {
      width: 100 / 2,
      bg_color,
      row: [
        {
          height: 100 / 2,
          bg_color,
          col: [
            {
              width: 100 / 2,
              bg_color,
              row: [
                { height: 100 / 2, bg_color },
                { height: 100 / 2, bg_color },
              ],
            },
            {
              width: 100 / 2,
              bg_color,
              row: [
                { height: 100 / 2, bg_color },
                { height: 100 / 2, bg_color },
              ],
            },
          ],
        },
        { height: 100 / 2, bg_color },
      ],
    },
    {
      width: 100 / 2,
      bg_color,
      row: [
        { height: 100 / 2, bg_color },
        {
          height: 100 / 2,
          bg_color,
          col: [
            {
              width: 100 / 2,
              bg_color,
              row: [
                { height: 100 / 2, bg_color },
                { height: 100 / 2, bg_color },
              ],
            },
            {
              width: 100 / 2,
              bg_color,
              row: [
                { height: 100 / 2, bg_color },
                { height: 100 / 2, bg_color },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const SquareInner2x2Inverse = {
  width,
  height,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 100 / 2,
      bg_color: "bg-blue-300",
      row: [
        {
          height: 100 / 2,
          bg_color: "bg-red-200",
        },
        {
          height: 100 / 2,
          bg_color: "bg-red-200",
          col: [
            {
              width: 100 / 2,
              bg_color: "bg-purple-400",
              row: [
                { height: 100 / 2, bg_color: "bg-blue-200" },
                { height: 100 / 2, bg_color: "bg-purple-300" },
              ],
            },
            {
              width: 100 / 2,
              bg_color: "bg-purple-300",
              row: [
                { height: 100 / 2, bg_color: "bg-green-200" },
                { height: 100 / 2, bg_color: "bg-red-300" },
              ],
            },
          ],
        },
      ],
    },
    {
      width: 100 / 2,
      bg_color: "bg-blue-400",
      row: [
        {
          height: 100 / 2,
          bg_color: "bg-green-100",
          col: [
            {
              width: 100 / 2,
              bg_color: "bg-purple-400",
              row: [
                { height: 100 / 2, bg_color: "bg-blue-200" },
                { height: 100 / 2, bg_color: "bg-purple-300" },
              ],
            },
            {
              width: 100 / 2,
              bg_color: "bg-purple-300",
              row: [
                { height: 100 / 2, bg_color: "bg-pink-300" },
                { height: 100 / 2, bg_color: "bg-red-300" },
              ],
            },
          ],
        },
        {
          height: 100 / 2,
          bg_color: "bg-yellow-200",
        },
      ],
    },
  ],
};

export const collagePage800x600 = {
  width,
  height: 800,
  bg_color: "bg-blue-500",
  col: [
    {
      width: 25,
      bg_color: "bg-blue-300",
      row: [
        { height: 30, bg_color: "bg-red-100" },
        { height: 25, bg_color: "bg-red-200" },
        { height: 45, bg_color: "bg-red-300" },
      ],
    },
    {
      width: 30,
      bg_color: "bg-blue-400",
      row: [
        { height: 20, bg_color: "bg-green-100" },
        { height: 30, bg_color: "bg-green-200" },
        { height: 25, bg_color: "bg-green-300" },
        { height: 25, bg_color: "bg-green-400" },
      ],
    },
    {
      width: 25,
      bg_color: "bg-blue-200",
      row: [
        { height: 40, bg_color: "bg-pink-100" },
        { height: 25, bg_color: "bg-pink-200" },
        { height: 35, bg_color: "bg-pink-300" },
      ],
    },
    {
      width: 20,
      bg_color: "bg-blue-100",
      row: [
        { height: 30, bg_color: "bg-purple-100" },
        { height: 25, bg_color: "bg-purple-200" },
        { height: 45, bg_color: "bg-purple-300" },
      ],
    },
  ],
};
