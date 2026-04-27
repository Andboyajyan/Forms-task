import { useEffect } from "react";
import RangeInput from "../../components/RangeInput";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../../context/useFormStore";
import { Controller, useForm } from "react-hook-form";

import styles from "./ThirdForm.module.css";
import { schema } from "./Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProduct } from "../../service/createProduct";

const ThirdForm = () => {
  const navigate = useNavigate();
  const { dataState: data, setData } = useFormStore();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      money: 200,
      duration: 10,
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  useEffect(() => {
    createProduct(data);
  }, [data]);

  const onSubmit = (values) => {
    setData(values);
    navigate("/modal");
  };

  return (
    <form className={styles.thirdForm} onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="money"
        control={control}
        render={({ field }) => (
          <RangeInput
            {...field}
            min={200}
            max={1000}
            step={100}
            actionName="$"
            value={field.value}
            onChange={(val) => field.onChange(val)}
          />
        )}
      />
      {errors.money && (
        <span className={styles.error}>{errors.money.message}</span>
      )}
      <Controller
        name="duration"
        control={control}
        render={({ field }) => (
          <RangeInput
            {...field}
            actionName="Дней"
            value={field.value}
            onChange={(val) => field.onChange(val)}
          />
        )}
      />
      {errors.duration && (
        <span className={styles.error}>{errors.duration.message}</span>
      )}
      <div className={styles.buttons}>
        <Button
          type="button"
          content="Назад"
          onClick={() => navigate("/step2")}
        />
        <Button content="Подать заявку" />
      </div>
    </form>
  );
};

export default ThirdForm;
