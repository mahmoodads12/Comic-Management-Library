"use client";
import React, { useState } from "react";
import axios from "axios";
import styles from "../../../../styles/AdminTools.module.css";

const AdminTools = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentDate = new Date().toISOString().split("T")[0]; // Get current date in YYYY-MM-DD format
    const formData = { ...form, published_date: currentDate };

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/add-comic`,
        formData
      );
      alert("Comic added successfully");
    } catch (error) {
      console.error("Error adding comic:", error);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Delete Comic</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="form-control"
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="form-control"
        />
        <button type="submit" className="btn btn-danger">
          Delete Comic
        </button>
      </form>
    </div>
  );
};

export default AdminTools;
