import React, { useEffect, useState } from "react";

interface AlertMessageProps {
  message: string;
  type?: "success" | "error" | "info";
}

const AlertMessage: React.FC<AlertMessageProps> = ({
  message,
  type = "success",
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const colors = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  };

  return (
    <div
      className={`fixed top-5 left-1/2 transform -translate-x-1/2 px-4 py-2 text-white rounded shadow ${colors[type]}`}
    >
      {message}
    </div>
  );
};

export default AlertMessage;
