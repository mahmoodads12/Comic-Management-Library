import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Importiere Bootstrap-Styles
import styles from "./EmailInput.module.css"; // Importiere die benutzerdefinierten CSS-Module

const EmailInput = (props) => {
  const { onClick } = props;
  return (
    <div className={`d-flex ${styles.customWidth}`}>
      <div className="input-group w-100">
        <input
          className="form-control"
          placeholder="Geben sie ihre E-Mail Adresse ein"
          type="email"
        />
        <button className="btn btn-danger" type="button">
          <img
            className="broken-messages-conversatio2"
            alt="Email"
            src="/images/broken--messages-conversation---mailbox.svg"
            style={{ width: "20px", height: "20px" }}
            onClick={onClick}
          />
        </button>
      </div>
    </div>
  );
};

export default EmailInput;
