import { StepLine } from "./StepLine";
import { StepIndicator } from "./StepIndicator";
import { STEPS } from "@/components/constant/Constant";

type StepperProps = {
  step: number;
};

export const Stepper = ({ step }: StepperProps) => {
  return (
    <div className="relative">
      <div className="absolute top-3.5 h-1 rounded-2xl flex w-full bg-purple-800">
        <StepLine filled={step > 1} />
        <StepLine filled={step > 2} />
      </div>

      <div className=" flex justify-between">
        {STEPS.map(({ icon, label, }, index) => (
          <StepIndicator key={index} Icon={icon} label={label} number={index + 1} step={step}/>
        ))}
      </div>
    </div>
  );
};
