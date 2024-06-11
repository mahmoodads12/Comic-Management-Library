"use client";
import React, { useState } from "react";
import axios from "axios";
import { FormControl, useFormControlContext } from "@mui/base/FormControl";
import { Input, inputClasses } from "@mui/base/Input";
import { styled } from "@mui/system";
import clsx from "clsx";
import { Container, Grid, Box, Typography, Button } from "@mui/material";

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
    <Container maxWidth="sm" style={{ marginTop: "7%" }}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        minHeight="100vh"
        justifyContent="start"
      >
        <Typography style={{ color: "#0C1421" }} variant="h4" gutterBottom>
          Add New Comic 😊
        </Typography>
        <p style={{ color: "#82878F" }}> Gib dein neues Comic Buch ein</p>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl>
                <Label>Title</Label>
                <StyledInput
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Title Name"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <Label>Author</Label>
                <StyledInput
                  name="author"
                  value={form.author}
                  onChange={handleChange}
                  placeholder="Author Name"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <Label>Category</Label>
                <StyledInput
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Category Name"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <Label>Description</Label>
                <StyledInput
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Description"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <Label>Image URL</Label>
                <StyledInput
                  name="img_url"
                  value={form.img_url}
                  onChange={handleChange}
                  placeholder="Image Pfad"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <Label>PDF URL</Label>
                <StyledInput
                  name="pdf_url"
                  value={form.pdf_url}
                  onChange={handleChange}
                  placeholder="PDF Pfad"
                />
                <HelperText />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                Add Comic
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Container>
  );
};

const StyledInput = styled(Input)(
  ({ theme }) => `
  .${inputClasses.input} {
    width: 100%;
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 8px 12px;
    border-radius: 8px;
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
    background: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
    border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
    box-shadow: 0px 2px 2px ${
      theme.palette.mode === "dark" ? grey[900] : grey[50]
    };

    &:hover {
      border-color: ${blue[400]};
    }

    &:focus {
      outline: 0;
      border-color: ${blue[400]};
      box-shadow: 0 0 0 3px ${
        theme.palette.mode === "dark" ? blue[600] : blue[200]
      };
    }
  }
`
);

const Label = styled(({ children, className }) => {
  const formControlContext = useFormControlContext();
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    if (formControlContext?.filled) {
      setDirty(true);
    }
  }, [formControlContext]);

  if (formControlContext === undefined) {
    return <p>{children}</p>;
  }

  const { error, required, filled } = formControlContext;
  const showRequiredError = dirty && required && !filled;

  return (
    <p className={clsx(className, error || showRequiredError ? "invalid" : "")}>
      {children}
      {required ? " *" : ""}
    </p>
  );
})`
  font-family: "IBM Plex Sans", sans-serif;
  font-size: 0.875rem;
  margin-bottom: 4px;

  &.invalid {
    color: red;
  }
`;

const HelperText = styled((props) => {
  const formControlContext = useFormControlContext();
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    if (formControlContext?.filled) {
      setDirty(true);
    }
  }, [formControlContext]);

  if (formControlContext === undefined) {
    return null;
  }

  const { required, filled } = formControlContext;
  const showRequiredError = dirty && required && !filled;

  return showRequiredError ? <p {...props}>This field is required.</p> : null;
})`
  font-family: "IBM Plex Sans", sans-serif;
  font-size: 0.875rem;
`;

const blue = {
  100: "#DAECFF",
  200: "#b6daff",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
  900: "#003A75",
};

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

export default AdminTools;
