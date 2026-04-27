import { Controller, useForm } from "react-hook-form";
import Input from "../../components/Input";
import { useFormStore } from "../../context/useFormStore";
import CustomSelect from "../../components/CustomSelect";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { schema } from "./Schema";

import styles from "./SecondForm.module.css";
import { getProducts } from "../../service/getProducts";
import Button from "../../components/Button";
import { zodResolver } from "@hookform/resolvers/zod";

const SecondForm = () => {
  const { dataState: data, setData } = useFormStore();
  const [products, setProducts] = useState<string[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then((res) => {
      setProducts(res);
    });
  }, []);

  const {
    control,
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      workPlace: "",
      address: "",
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const onSubmit = (values) => {
    setData(values);
    navigate("/step3");
  };

  return (
    <form className={styles.secondForm} onSubmit={handleSubmit(onSubmit)}>
      <Input
        name="address"
        type="text"
        placeholder="Address"
        error={errors?.address?.message}
        {...register("address")}
      />
      {errors.address && (
        <span className={styles.error}>{errors.address.message}</span>
      )}
      <Controller
        name="workPlace"
        control={control}
        render={({ field }) => (
          <CustomSelect
            {...field}
            placeholder="Work place"
            options={products.map((p) => ({ label: p, value: p }))}
          />
        )}
      />
      <div className={styles.buttons}>
        <Button type="button" content="Назад" onClick={() => navigate("/")} />
        <Button content="Далее" />
      </div>
    </form>
  );
};

export default SecondForm;
