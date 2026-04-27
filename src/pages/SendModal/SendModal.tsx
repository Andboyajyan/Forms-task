import Modal from "react-modal";
import { useFormStore } from "../../context/useFormStore";

import styles from "./SendModal.module.css";

Modal.setAppElement("#root");

const SendModal = () => {
  const { dataState: data } = useFormStore();
  return (
    <Modal className={styles.modal} isOpen={true}>
      <div className={styles.modalContent}>
        <h2>
          Поздравляем, {data.lastName} {data.firstName}. Вам одобрена{" "}
          {data.money}$ на {data.duration} дней.
        </h2>
      </div>
    </Modal>
  );
};

export default SendModal;
