import React, { useEffect, useState } from 'react';

const ToggleButtonPage: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchState = async () => {
      try {
        const response = await fetch('http://localhost:8080/v1/toggle');
        const data = await response.json();
        console.log("data ki value", data);
        setIsEnabled(data.status);
      } catch (error) {
        console.error('Error fetching toggle state:', error);
      }
    };

    fetchState();
  }, []);

  // Handle toggle button click
  const handleToggle = async () => {
    const newStatus = !isEnabled;
    try {
      const response = await fetch('http://localhost:8080/v1/toggle', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStatus),
      });

      if (response.ok) {
        setIsEnabled(newStatus);
      } else {
        console.error('Failed to update toggle state');
      }
    } catch (error) {
      console.error('Error updating toggle state:', error);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Toggle Button</h1>
      <button
        onClick={handleToggle}
        style={{
          backgroundColor: isEnabled ? 'green' : 'gray',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        {isEnabled ? 'Track1' : 'Track2'}
      </button>
    </div>
  );
};

export default ToggleButtonPage;