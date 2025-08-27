import { createFileRoute } from "@tanstack/react-router";
import { BenefitRow } from "../components/benefitRow";
import { SubmitButton } from "../components/button";
import ManOnComputer from "../assets/man-on-computer.png";
import featuresImg from "../assets/features.png";
import { useMemo } from "react";

const benefits = [
  {
    startText: "Cut Costs",
    mainText: "by Getting Best Rates",
    endText: "Quicker",
  },
  {
    startText: "Increase Revenue",
    mainText: "by Winning More Deals",
    endText: "Faster",
  },
  {
    startText: "Supercharge Service",
    mainText: "by Delivering Unmatched",
    endText: "Quality",
  },
];
export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const isMobile = useMemo(() => window.innerWidth < 640, [window.innerWidth]);
  return (
    <div className="mb-8 mx-8 benefit-box-shadow h-full max-sm:m-0 ">
      <div className="background-light-gradient relative p-12 max-sm:px-4 max-sm:py-8  max-sm:text-center  ">
        <div className=" text-[4rem] -tracking-wider text-primary-gradient leading-[4.75rem] font-bold max-sm:text-4xl max-sm:leading-[2.5rem] ">
          Boost Your Income {isMobile ? "&" : "and"} Service Excellence
        </div>
        <div className="text-neutral-900 text-[4rem] -tracking-wider leading-[4.75rem] font-bold max-sm:text-4xl max-sm:leading-[2.5rem] ">
          with Personal AI Logistics Assistant
        </div>
        <div className="tracking-normal leading-10 text-[2rem] mt-4 max-sm:mt-2 max-sm:text-2xl max-sm:leading-8 max-sm:tracking-tighter">
          <span className=" text-primary-gradient font-light max-sm:block">
            No Boss Approval Needed{" "}
          </span>
          <span className=" text-neutral-900 font-light">
            - The Logistics Tool{" "}
          </span>
          <span className=" font-semibold ">You Control</span>
        </div>
        <div className="flex relative max-sm:block ">
          <div className="mt-20 max-sm:mt-8 ">
            <div className="w-[38.5vw] max-sm:w-full">
              {benefits.map((benefit) => (
                <BenefitRow key={benefit.startText} {...benefit} />
              ))}
              {isMobile && (
                <div className="relative  pt-8">
                  <div className=" absolute bg-[url(table.png)] bg-no-repeat bg-top bg-size-[35rem_35rem] opacity-5 h-[35rem]  w-[100vw] z-10 top-[-10rem] left-[-1rem]" />
                  <img
                    src={featuresImg}
                    className="w-full  z-20 relative primary-box-shadow"
                  />
                </div>
              )}
              <div className="relative pt-20 max-sm:pt-8 z-30">
                <SubmitButton className=" w-full relative z-30" />
                <div className="text-base font-normal text-center text-neutral-800 mt-2 pb-[11.25rem] max-sm:pb-0 z-30 ">
                  No Training or Talking Required!
                </div>
                <div className="absolute  bg-[url(table.png)] bg-no-repeat bg-size-[75vw_30rem] left-[-2.5vw]  bg-position-[left_bottom_-4rem] opacity-6 h-[35rem] w-[100vw] bottom-0 max-sm:hidden" />
              </div>
            </div>
          </div>
          {!isMobile && (
            <img
              className="absolute  right-[-3rem] w-[50vw] bottom-[-15.6vw] 3xl:bottom-[-13.5vw] 3xl:w-[45vw] z-30 "
              src={ManOnComputer}
            />
          )}
        </div>
      </div>
    </div>
  );
}
