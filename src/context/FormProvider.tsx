import { useMemo, useState, type ReactNode } from "react";
import { FormContext } from "./FormContext";
import type { Data } from "../types/DataType";

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [dataState, setDataState] = useState<Partial<Data>>({});

  const setData = (values: Partial<Data>) => {
    setDataState((prev) => ({
      ...prev,
      ...values,
    }));
  };
  const reset = () => setDataState({});

  const value = useMemo(
    () => ({
      dataState,
      setData,
      reset,
    }),
    [dataState]
  );

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};
