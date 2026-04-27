import cn from "classnames";
import type { Option } from "../../types/OptionType";

import styles from "./CustomSelect.module.css";
import type { FC } from "react";

interface CustomSelectProps {
  options: Option[];
  value: string;
  name: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const CustomSelect: FC<CustomSelectProps> = ({
  name,
  options,
  value,
  onChange,
  placeholder,
  className,
  ...props
}) => {
  return (
    <div className={cn(styles.customSelect, className)}>
      <select
        name={name}
        className={cn(styles.select, {
          [styles.placeholder]: !value,
        })}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className={styles.option}
          >
            {option.label}
          </option>
        ))}
      </select>

      <span className={styles.arrow}>▼</span>
    </div>
  );
};

export default CustomSelect;
