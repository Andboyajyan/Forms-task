import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import Input from "../../components/Input";
import { Controller, useForm } from "react-hook-form";
import schema from "./Schema";
import type z from "zod";

import styles from "./FirstForm.module.css";
import { useEffect } from "react";
import { useFormStore } from "../../context/useFormStore";
import { useNavigate } from "react-router-dom";

export type FormData = z.infer<typeof schema>;

const FirstForm = () => {
  const { dataState: data, setData } = useFormStore();

  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
    // setValue,
  } = useForm<FormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      gender: "male",
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const onSubmit = (values: FormData) => {
    setData(values);
    navigate("/step2");
  };

  return (
    <form className={styles.firstForm} onSubmit={handleSubmit(onSubmit)}>
      <Input
        {...register("firstName")}
        type="text"
        placeholder="First Name"
        error={errors?.firstName?.message}
      />
      {errors.firstName && (
        <span className={styles.error}>{errors.firstName.message}</span>
      )}
      <Input
        {...register("lastName")}
        type="text"
        placeholder="Last Name"
        error={errors?.lastName?.message}
      />
      {errors.lastName && (
        <span className={styles.error}>{errors.lastName.message}</span>
      )}
      <Input
        {...register("phone", {
          onChange: (e) => {
            e.target.value = e.target.value.replace(/[^\d+]/g, "");
          },
        })}
        type="tel"
        placeholder="Phone Number"
        error={errors?.phone?.message}
      />
      {errors.phone && (
        <span className={styles.error}>{errors.phone.message}</span>
      )}
      <Controller
        name="gender"
        control={control}
        render={({ field }) => (
          <CustomSelect
            {...field}
            placeholder="Gender"
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
            ]}
          />
        )}
      />
      <Button content="Далее" />
    </form>
  );
};

export default FirstForm;
