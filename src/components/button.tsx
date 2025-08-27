import React from "react";
import ArrowWithCircle from "../assets/arrow-with-circle.svg";
interface SubmitButton {
  text?: string;
  className?: string;
}

export const SubmitButton = ({ text, className }: SubmitButton) => {
  return (
    <button
      className={`py-4 px-8 flex justify-center bg-primary rounded-lg  text-white ${className ? className : ""}`}>
      <div className="pr-4 tracking-normal text-lg">
        {text ?? "Try Right Now for Free"}
      </div>
      <img src={ArrowWithCircle} />
    </button>
  );
};
