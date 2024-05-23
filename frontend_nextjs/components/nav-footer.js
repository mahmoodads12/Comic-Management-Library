"use client";

import { useMemo } from "react";
import {
  Select,
  InputLabel,
  MenuItem,
  FormHelperText,
  FormControl,
} from "@mui/material";
import "./nav-footer.css";
import "bootstrap/dist/css/bootstrap.min.css";

const NavFooter = ({
  hauptschlich,
  lektre,
  favorit,
  navigationItemsWidth,
  propMinWidth1,
  propMinWidth2,
  propMinWidth3,
}) => {
  const navigationItemsStyle = useMemo(() => {
    return {
      width: navigationItemsWidth,
    };
  }, [navigationItemsWidth]);

  const hauptschlich1Style = useMemo(() => {
    return {
      minWidth: propMinWidth1,
    };
  }, [propMinWidth1]);

  const lektre1Style = useMemo(() => {
    return {
      minWidth: propMinWidth2,
    };
  }, [propMinWidth2]);

  const favorit1Style = useMemo(() => {
    return {
      minWidth: propMinWidth3,
    };
  }, [propMinWidth3]);

  return (
    <div className="navigation-items" style={navigationItemsStyle}>
      <FormControl
        className="page-links"
        variant="outlined"
        sx={{
          borderRadius: "0px 0px 0px 0px",
          width: "130px",
          height: "45px",
          m: 0,
          p: 0,
          "& .MuiInputBase-root": {
            m: 0,
            p: 0,
            minHeight: "45px",
            justifyContent: "center",
            display: "inline-flex",
          },
          "& .MuiInputLabel-root": {
            m: 0,
            p: 0,
            minHeight: "45px",
            display: "inline-flex",
          },
          "& .MuiMenuItem-root": {
            m: 0,
            p: 0,
            height: "45px",
            display: "inline-flex",
          },
          "& .MuiSelect-select": {
            m: 0,
            p: 0,
            height: "45px",
            alignItems: "center",
            display: "inline-flex",
          },
          "& .MuiInput-input": { m: 0, p: 0 },
          "& .MuiInputBase-input": { textAlign: "left", p: "0 !important" },
        }}
      >
        <InputLabel color="primary">Seiten</InputLabel>
        <Select color="primary" label="Seiten" disableUnderline displayEmpty>
          <MenuItem value="Seiten">Seiten</MenuItem>
        </Select>
        <FormHelperText />
      </FormControl>
      <div className="social-links">
        <div className="social-labels">
          <a className="hauptschlich3" style={hauptschlich1Style}>
            {hauptschlich}
          </a>
        </div>
        <div className="social-icons">
          <div className="lektre3" style={lektre1Style}>
            {lektre}
          </div>
        </div>
        <div className="youtube-links">
          <div className="favorit3" style={favorit1Style}>
            {favorit}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavFooter;
