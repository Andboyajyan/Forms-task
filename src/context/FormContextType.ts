import type { Data } from "../types/DataType";

export type FormContextType = {
  dataState: Partial<Data>;
  setData: (values: Partial<Data>) => void;
  reset: () => void;
};
