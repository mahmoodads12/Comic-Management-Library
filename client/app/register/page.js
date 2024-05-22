"use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import styles from "../../styles/Form.module.css";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:3001/users/register", data);
      router.push("/login");
    } catch (error) {
      console.error("Error registering user:", error);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && <span>{errors.username.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <span>{errors.password.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="role">Role</label>
          <input id="role" {...register("role")} />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="gender">Gender</label>
          <input id="gender" {...register("gender")} />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="date_of_birth">Date of Birth</label>
          <input
            id="date_of_birth"
            type="date"
            {...register("date_of_birth")}
          />
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
