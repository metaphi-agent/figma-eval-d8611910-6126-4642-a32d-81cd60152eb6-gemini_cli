import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '', ...props }: CardProps) => {
  return (
    <div 
      className={`bg-white rounded-[20px] p-4 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
