import type React from "react";
import { forwardRef } from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        {...rest}
        className={`px-3 py-1.5 text-sm bg-black text-white rounded-lg hover:bg-gray-800 ${
          className ?? ""
        }`}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
