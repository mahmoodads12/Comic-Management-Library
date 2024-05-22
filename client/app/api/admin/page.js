// src/components/AdminTools.js
"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import styles from "../../../styles/AdminTools.module.css";
import { useAuth } from "../../context/AuthContext";
import Cookies from "js-cookie";
const AdminTools = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    img_url: "",
    pdf_url: "",
    published_date: "",
  });
  const user = Cookies.get("token");
  const router = useRouter();

  useEffect(() => {
    if (!user || !user.isAdmin) {
      console.log(user);

      router.push("/login");
    }
  }, [user, router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = Cookies.get("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/add-comic`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Comic added successfully");
    } catch (error) {
      console.error("Error adding comic:", error);
    }
  };

  if (!user || !user.isAdmin)
    return <p>You do not have permission to view this page.</p>;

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
        <input
          type="date"
          name="published_date"
          placeholder="Published Date"
          value={form.published_date}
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
