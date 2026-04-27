import { createContext } from "react";
import type { Data } from "../types/DataType";

export const FormContext = createContext<{
  dataState: Partial<Data>;
  setData: (v: Partial<Data>) => void;
} | null>(null);
