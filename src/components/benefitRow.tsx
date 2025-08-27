import React from "react";
import checkbox from "../assets/checkbox.svg";

interface BenefitRowProps {
  startText: string;
  mainText: string;
  endText: string;
}

export const BenefitRow = ({
  startText,
  mainText,
  endText,
}: BenefitRowProps) => {
  return (
    <div className="pl-5 py-3 flex bg-white rounded-lg  text-[1.1rem] mb-3 max-sm:nth-[3]:mb-0 max-sm:text-left max-sm:items-start">
      <img src={checkbox} className="mr-3 leadin g-7 tracking-normal " />
      <div>
        <span className="font-bold">{startText} </span>
        <span>{mainText} </span>
        <span className="font-bold">{endText}</span>
      </div>
    </div>
  );
};
