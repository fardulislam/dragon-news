import React from "react";
import classimage from "../../assets/class.png";
import swimming from "../../assets/swimming.png";
import playground from "../../assets/playground.png";
import blackimage from '../../assets/bg.png'
const Qzone = () => {
  return (
    <div className="">
        <div className=" space-y-5 bg-base-200 py-3 px-2 ">
      <h2 className="font-bold mb-5">Q-Zone</h2>
      
        <img src={swimming} alt="" />
        <img src={classimage} alt="" />
        <img src={playground} alt="" />
      </div>
      <div className="py-4">
        <img src={blackimage} alt="" />
      </div>
    </div>
    
  );
};

export default Qzone;
