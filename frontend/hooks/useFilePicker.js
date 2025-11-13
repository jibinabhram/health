// hooks/useFilePicker.js
import { useState } from 'react';

const useFilePicker = () => {
  const [file, setFile] = useState(null);

  const pickFile = () => {
    // Simulate file selection
    const mockFile = {
      name: '2025-02-23_093000.csv',
      type: 'text/csv',
    };
    setFile(mockFile);
    console.log('Simulated file picked:', mockFile.name);
  };

  return { file, pickFile, setFile };
};

export default useFilePicker;