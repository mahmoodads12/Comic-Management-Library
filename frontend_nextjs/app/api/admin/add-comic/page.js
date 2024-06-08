"use client";
import React, { useState } from "react";
import axios from "axios";
import styles from "../../../../styles/AdminTools.module.css";

const AdminTools = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    img_url: "",
    pdf_url: "",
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
      <h1 className={styles.title}>Add New Comic</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="img_url"
          placeholder="Image URL"
          value={form.img_url}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="pdf_url"
          placeholder="PDF URL"
          value={form.pdf_url}
          onChange={handleChange}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Add Comic
        </button>
      </form>
    </div>
  );
};

export default AdminTools;
