export const validateInput = (value) => {
  if (value === '') {
    return '';
  }
  
  const normalizedValue = value.replace(',', '.');
  const numValue = parseFloat(normalizedValue);
  
  if (isNaN(numValue)) {
    return 'Por favor ingrese un número válido';
  }
  
  if (numValue < 0) {
    return 'El precio no puede ser negativo';
  }
  
  return '';
};

export const calculateDiscountPercentage = (subtotal) => {
  if (subtotal >= 13000) {
    return 0;
  } else if (subtotal >= 5000) {
    return 20;
  } else if (subtotal >= 1000) {
    return 10;
  } else {
    return 0;
  }
};

export const formatCurrency = (amount) => {
  return `L${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
};