import type { FC } from "react";

import styles from "./Button.module.css";

interface ButtonProps {
  content: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

const Button: FC<ButtonProps> = ({ content, type, onClick }) => {
  return (
    <button type={type} onClick={onClick} className={styles.button}>
      {content}
    </button>
  );
};

export default Button;
