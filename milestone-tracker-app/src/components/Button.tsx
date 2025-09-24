
import React from 'react';

interface ButtonProps {
  actions: (() => void)[];
  text: string;
  color?: string;
  state?: 'active' | 'disabled';
}

const classStyle = 'active:bg-blue-700 text-white w-fit px-3 py-2 rounded-lg shadow-[0_3px_10px_rgb(0,0,0,0.2)]'

const Button: React.FC<ButtonProps> = ({ actions, text, color='bg-blue-500 hover:bg-blue-600', state = 'active' }) => {
  const handleClick = () => {
    if (state === 'active') {
      actions.forEach(action => action());
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === 'disabled'}
      className={`button ${state} ${classStyle} ${color}`}
    >
      {text}
    </button>
  );
};

export default Button;