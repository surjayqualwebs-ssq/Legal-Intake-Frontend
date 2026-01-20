import { createContext, useState, useEffect } from 'react';
import { getCases } from '../services/caseService';

export const CaseContext = createContext();

export const CaseProvider = ({ children }) => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      const data = await getCases();
      setCases(data);
      setLoading(false);
    };
    fetchCases();
  }, []);

  return (
    <CaseContext.Provider value={{ cases, setCases, loading }}>
      {children}
    </CaseContext.Provider>
  );
};
