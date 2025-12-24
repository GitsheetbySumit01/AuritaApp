import React, { createContext, useContext, useState } from "react";

const SavedContext = createContext<any>(null);

export const SavedProvider = ({ children }: any) => {
  const [saved, setSaved] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <SavedContext.Provider value={{ saved, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);
