import React, { createContext, useContext, useState } from 'react';

type NutritionDatasetType = any[];

const NutritionDatasetContext = createContext<{
  data: NutritionDatasetType;
  setData: (d: NutritionDatasetType) => void;
}>({
  data: [],
  setData: () => {},
});

export const NutritionDatasetProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [data, setData] = useState<NutritionDatasetType>([]);
  return (
    <NutritionDatasetContext.Provider value={{data, setData}}>
      {children}
    </NutritionDatasetContext.Provider>
  );
};

export function useNutritionDataset() {
  return useContext(NutritionDatasetContext);
}
