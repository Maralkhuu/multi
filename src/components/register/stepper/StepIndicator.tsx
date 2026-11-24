import { cn } from "cn";
import { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";

import React from "react";
type StepIndicatorProps = {
  label: string;
  Icon: LucideIcon;
  step: FormStep
  number: number;
};

export const StepIndicator = ({ Icon, label, number, step }: StepIndicatorProps) => {
  return (
    <div className="flex flex-col relative first:items-start last:items-end">
      <span className={cn("size-8 flex justify-center items-center rounded-full", step > number ? "bg-[#BE94FD]" : "bg-[#34253F] border border-white")}>{step > number ? <Check /> : number}</span>
      <span className="flex gap-1.5 items-baseline ">
        <Icon size={12} />
        <span>{label}</span>
      </span>
    </div>
  );
};
