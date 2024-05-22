import { useCallback } from "react";
import {
  Select,
  InputLabel,
  MenuItem,
  FormHelperText,
  FormControl,
  InputAdornment,
} from "@mui/material";
import "./header.css";

const Header = () => {
  const onMainReadingPomodoroLabels1Click = useCallback(() => {
    const anchor = document.querySelector(
      "[data-scroll-to='inUnsererBcherwelt']"
    );
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  const onMainReadingPomodoroLabelsClick = useCallback(() => {
    // Please sync "pomodoro " to the project
  }, []);

  return (
    <header className="auth-log">
      <nav className="logo2">
        <nav className="paradise-panel">
          <div className="d1">D</div>
          <div className="c1">C</div>
          <a className="paradies1">Paradies</a>
        </nav>
      </nav>
      <div className="main-reading-pomodoro">
        <div className="main-reading-pomodoro-labels">
          <button className="hauptschlich2">Hauptsächlich</button>
        </div>
        <div
          className="main-reading-pomodoro-labels1"
          onClick={onMainReadingPomodoroLabels1Click}
        >
          <div className="lektre2">Lektüre</div>
        </div>
        <button
          className="main-reading-pomodoro-labels2"
          onClick={onMainReadingPomodoroLabelsClick}
        >
          <div className="pomodoro1">{`pomodoro `}</div>
        </button>
        <div className="component-41">
          <FormControl
            className="abschnitte-group"
            variant="outlined"
            sx={{
              borderRadius: "0px 0px 0px 0px",
              width: "137px",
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
            <InputLabel color="primary">Abschnitte</InputLabel>
            <Select
              color="primary"
              name="Abschnitte"
              label="Abschnitte"
              disableUnderline
              displayEmpty
            />
            <FormHelperText />
          </FormControl>
          <div className="listt-abschnitte1">
            <div className="component-35">
              <div className="abschnitte5">Abschnitte</div>
            </div>
            <div className="component-36">
              <div className="abschnitte6">Abschnitte</div>
            </div>
            <div className="component-37">
              <div className="abschnitte7">Abschnitte</div>
            </div>
            <div className="component-38">
              <div className="abschnitte8">Abschnitte</div>
            </div>
            <div className="component-39">
              <div className="abschnitte9">Abschnitte</div>
            </div>
          </div>
        </div>
      </div>
      <div className="avatar-fav">
        <div className="component-21">
          <li className="favorit2">Favorit</li>
          <div className="fav8">
            <img className="vector-icon14" alt="" src="/vector.svg" />
          </div>
        </div>
        <img className="avtar-icon1" alt="" src="/avtar@2x.png" />
      </div>
    </header>
  );
};

export default Header;
