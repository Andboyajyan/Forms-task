import { forwardRef, type FC } from "react";
import cn from "classnames";

import styles from "./Input.module.css";

type InputProps = {
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input: FC<InputProps> = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <div className={styles.input}>
        <input
          ref={ref}
          className={cn(styles.inputField, className, {
            [styles.error]: !!error,
          })}
          {...props}
        />
      </div>
    );
  }
);

export default Input;
