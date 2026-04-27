import { useContext } from "react";
import { FormContext } from "./FormContext";

export const useFormStore = () => {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("FormProvider missing");
  return ctx;
};
