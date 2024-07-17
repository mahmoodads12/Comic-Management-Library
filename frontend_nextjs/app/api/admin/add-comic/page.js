"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FormControl, useFormControlContext } from "@mui/base/FormControl";
import { Input, inputClasses } from "@mui/base/Input";
import { styled } from "@mui/system";
import clsx from "clsx";
import { useDropzone } from "react-dropzone";
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import CustomizedProgressBars from "@/components/common/Spinner";

const AdminTools = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
  });
  const [imgFile, setImgFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [spinner, setSpinner] = useState(false);

  useEffect(() => {
    // Prevent scrolling on the entire page
    document.body.style.overflow = "hidden";
    return () => {
      // Re-enable scrolling when component unmounts
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentDate = new Date().toISOString().split("T")[0]; // Aktuelles Datum im YYYY-MM-DD-Format erhalten
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("author", form.author);
    formData.append("category", form.category);
    formData.append("description", form.description);
    formData.append("published_date", currentDate);
    formData.append("img_file", imgFile);
    formData.append("pdf_file", pdfFile);

    try {
      setSpinner(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/add-comic`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Comic erfolgreich hinzugefügt");
      setSpinner(false);
    } catch (error) {
      console.error("Fehler beim Hinzufügen des Comics:", error);
      setSpinner(false); // Sicherstellen, dass der Spinner bei einem Fehler stoppt
    }
  };

  const handleDropImg = (acceptedFiles) => {
    setImgFile(acceptedFiles[0]);
  };

  const handleDropPdf = (acceptedFiles) => {
    setPdfFile(acceptedFiles[0]);
  };

  return (
    <div>
      <video
        autoPlay
        loop
        muted
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: "-1",
          objectFit: "cover",
        }}
      >
        <source src="/videos/Add Comic.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <Container
        maxWidth="sm"
        style={{
          marginTop: "7%",
          position: "relative",
          zIndex: "1",
          color: "#FFA610",
          fontSize: "1rem",
        }}
      >
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          minHeight="100vh"
          justifyContent="start"
        >
          <Typography style={{ color: "#008FD8" }} variant="h4" gutterBottom>
            Neues Comic hinzufügen 😊
          </Typography>
          <p style={{ color: "#008FD8" }}> Gib dein neues Comic Buch ein</p>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl>
                  <Label>Titel</Label>
                  <StyledInput
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Titel"
                  />
                  <HelperText />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <Label>Autor</Label>
                  <StyledInput
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Autor"
                  />
                  <HelperText />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <Label>Kategorie</Label>
                  <StyledInput
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Kategorie"
                  />
                  <HelperText />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <Label>Beschreibung</Label>
                  <StyledInput
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Beschreibung"
                  />
                  <HelperText />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <Label>Bilddatei</Label>
                  <FileDropzone onDrop={handleDropImg} file={imgFile} />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <Label>PDF-Datei</Label>
                  <FileDropzone onDrop={handleDropPdf} file={pdfFile} />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  style={{ backgroundColor: "#008FD8", color: "#fff" }}
                >
                  Comic hinzufügen
                </Button>
              </Grid>
              {spinner && (
                <Grid
                  item
                  xs={12}
                  container
                  justifyContent="center"
                  alignItems="center"
                >
                  <CustomizedProgressBars />
                </Grid>
              )}
            </Grid>
          </form>
        </Box>
      </Container>
    </div>
  );
};

const FileDropzone = ({ onDrop, file }) => {
  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <Box
      {...getRootProps()}
      p={2}
      border="1px dashed #ccc"
      textAlign="center"
      style={{ cursor: "pointer" }}
    >
      <input {...getInputProps()} />
      {file
        ? file.name
        : "Ziehe eine Datei hierher oder klicke, um eine auszuwählen"}
    </Box>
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
    return <div>{children}</div>;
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
  font-size: 1rem;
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

  return showRequiredError ? (
    <p {...props}>Dieses Feld ist erforderlich.</p>
  ) : null;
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
