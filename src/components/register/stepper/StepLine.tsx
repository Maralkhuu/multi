import {cn} from "@/components/lib/utils"

type StepLineProps = {
    filled: boolean
}

export const StepLine = ({filled}: StepLineProps) => {
  return (
    <div className={cn("flex-1 rounded-2xl bg-pink-300 h-1 transition duration-300 origin-left", filled ? "scale-x-100" : "scale-x-0")}></div>
  )
}
