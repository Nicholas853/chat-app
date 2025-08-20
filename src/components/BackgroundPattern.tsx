import React from "react";

interface BackgroundPatternProps {
  children: React.ReactNode;
}

const BackgroundPattern: React.FC<BackgroundPatternProps> = ({ children }) => {
  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-bgGradientFrom to-bgGradientTo flex items-center justify-center">
      <div className="w-full max-w-md sm:max-w-2xl p-4 sm:p-8 glass shadow-glass">
        {children}
      </div>
    </div>
  );
};

export default BackgroundPattern;
