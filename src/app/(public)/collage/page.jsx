import React from "react";
import CustomCollage from "@/items/component/collage/CustomCollage";
import { SquareInner2x2 } from "@/template/SquareCollage";
import Collage from "@/items/component/collage/Collage";

const collagePage = () => {
  return (
    <div className="m-4">
      <CustomCollage collageTemplate={SquareInner2x2} />;{/* <Collage /> */}
    </div>
  );
};

export default collagePage;
