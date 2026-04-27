import type { FC } from "react";

import styles from "./RangeInput.module.css";

interface RangeInputProps {
  name: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  actionName?: string;
  onChange?: (value: number) => void;
}

const RangeInput: FC<RangeInputProps> = ({
  name,
  min = 10,
  max = 30,
  step = 1,
  value,
  actionName,
  onChange,
}) => {
  return (
    <div className={styles.rangeInput}>
      <input
        name={name}
        className={styles.rangeInputField}
        type="range"
        id=""
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          onChange(Number(e.target.value));
        }}
      />
      <span>
        {value} {actionName}
      </span>
    </div>
  );
};

export default RangeInput;
