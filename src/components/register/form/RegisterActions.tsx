import { Button } from "../../ui/button";
type RegisterActionsProps = {
  step: FormStep;
  onBack: () => void
};

export const RegisterActions = ({ step, onBack}: RegisterActionsProps) => {
  return (
    <div className="flex">
        {step > 0 && <Button
        type="button"
        onClick={onBack}
        className="mt-4 h-11 bg-transparent border border-[#90A1B9] text-slate-950 hover:bg-purple-300"
      >
        Back
      </Button>}
      
      <Button
        type="submit"
        className="mt-4 h-11 bg-purple-400 text-slate-950 hover:bg-purple-300"
      >
        Continue
      </Button>
    </div>
  );
};
