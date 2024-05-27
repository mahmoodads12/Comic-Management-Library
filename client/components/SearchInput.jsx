// components/SearchInput.jsx

import React, { useState } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  Box,
  Button,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTheme } from "@mui/material/styles";

const SearchInput = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("name");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSearch = (event) => {
    event.preventDefault();
    if (onSearch) {
      onSearch(searchTerm, searchCategory);
    }
  };

  return (
    <form
      role="search"
      onSubmit={handleSearch}
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Box
        sx={{
          minWidth: 120,
          marginRight: isMobile ? 0 : 2,
          marginBottom: isMobile ? 2 : 0,
        }}
      >
        <FormControl fullWidth>
          <Select
            id="search-category"
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
            displayEmpty
          >
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="category">Category</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <TextField
        name="search"
        variant="outlined"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton type="submit">
                <SearchIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          flexGrow: 1,
          marginRight: isMobile ? 0 : 2,
          marginBottom: isMobile ? 2 : 0,
        }}
      />
      <Button type="submit" variant="contained" color="primary">
        Search
      </Button>
    </form>
  );
};

export default SearchInput;
