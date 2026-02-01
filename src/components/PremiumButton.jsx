import React from 'react';

/**
 * ⚡ BOLT: Hoisting static classes prevents unnecessary string join operations
 * and memory allocations during component re-renders.
 */
const BASE_CLASSES = [
  'px-6 py-3',
  'font-semibold text-text-primary',
  'bg-gradient-to-r from-sky-500 to-sky-600',
  'rounded-xl',
  'shadow-[0_4px_12px_rgba(14,165,233,0.2)]',
  /**
   * ⚡ BOLT: Using a specific transition property class instead of 'all'
   * to minimize browser style recalculation and layout overhead.
   */
  'transition-premium duration-300',
  'hover:-translate-y-0.5',
  'hover:shadow-[0_8px_24px_rgba(14,165,233,0.3)]',
  'active:translate-y-px',
  'active:shadow-[0_2px_8px_rgba(14,165,233,0.2)]',
  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary focus:ring-sky-500',
  'disabled:opacity-70 disabled:cursor-not-allowed',
].join(' ');

const PremiumButton = ({ children, className = '', onClick, isLoading = false, ...props }) => {
  const combinedClassName = className ? `${BASE_CLASSES} ${className}` : BASE_CLASSES;

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={combinedClassName}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default PremiumButton;
