import React from "react";
import { useNavigate } from "react-router-dom";

interface CustomButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  text,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200 ${className}`}
    >
      {text}
    </button>
  );
};

export const BackButton: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const navigate = useNavigate();
  return (
    <CustomButton
      text="Back"
      onClick={() => navigate(-1)}
      className={`bg-red-600 hover:bg-red-700 ${className}`}
    />
  );
};
