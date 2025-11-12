import React from 'react';

const ResultsDisplay = ({ subtotal, discountPercentage, discountAmount, total }) => {
  const formatCurrency = (amount) => {
    return `L${amount.toFixed(2)}`;
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Resultados de la Compra</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">
            Descuento {discountPercentage > 0 ? `${discountPercentage}%` : '0%'}:
          </span>
          <span className="font-medium text-red-600">
            -{formatCurrency(discountAmount)}
          </span>
        </div>
        
        <hr className="border-gray-300" />
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-800">Total a Pagar:</span>
          <span className="text-lg font-bold text-green-600">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;