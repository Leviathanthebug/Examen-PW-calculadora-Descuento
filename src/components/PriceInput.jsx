import React from 'react';

const PriceInput = ({ index, value, error, onChange }) => {
  return (
    <div className="mb-4">
      <label 
        htmlFor={`price-${index}`}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Producto {index + 1}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-500">L</span>
        </div>
        <input
          id={`price-${index}`}
          type="text"
          value={value}
          onChange={(e) => onChange(index, e.target.value)}
          className={`w-full pl-8 pr-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            error ? 'border-red-500 bg-red-50' : 'border-gray-300'
          }`}
          placeholder="0.00"
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 font-medium">{error}</p>
      )}
    </div>
  );
};

export default PriceInput;