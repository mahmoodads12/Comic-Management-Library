"use client";
import React, { useState } from "react";
import axios from "axios";
import styles from "../../../styles/AdminTools.module.css";

const AdminTools = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
  });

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
