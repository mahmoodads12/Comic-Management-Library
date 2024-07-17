"use client";
import { createContext, useState } from "react";

export const DeleteModeContext = createContext();

export const DeleteModeProvider = ({ children }) => {
  const [deleteMode, setDeleteMode] = useState(false);

  return (
    <DeleteModeContext.Provider value={{ deleteMode, setDeleteMode }}>
      {children}
    </DeleteModeContext.Provider>
  );
};
