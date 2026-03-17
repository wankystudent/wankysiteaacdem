
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const LogoAdminWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clicks, setClicks] = useState(0);
  const navigate = useNavigate();

  const handleLogoClick = () => {
    const next = clicks + 1;
    if (next >= 5) {
      setClicks(0);
      navigate('/admin-auth'); // Route cachée pour l'authentification admin
    } else {
      setClicks(next);
    }
  };

  return (
    <div onDoubleClick={handleLogoClick}>
      {children}
    </div>
  );
};
