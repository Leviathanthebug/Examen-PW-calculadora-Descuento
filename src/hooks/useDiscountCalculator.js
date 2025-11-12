// @ts-nocheck
import { useState, useEffect } from 'react';
import { validateInput, calculateDiscountPercentage } from '../utils/validators';

const useDiscountCalculator = () => {
  const [prices, setPrices] = useState(['', '', '', '', '']);
  const [subtotal, setSubtotal] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [total, setTotal] = useState(0);
  const [errors, setErrors] = useState(Array(5).fill(''));

  useEffect(() => {
    let newSubtotal = 0;
    let hasErrors = false;

    prices.forEach((price) => {
      const error = validateInput(price);
      if (error) {
        hasErrors = true;
        return;
      }
      
      if (price !== '' && !error) {
        const normalizedPrice = price.replace(',', '.');
        newSubtotal += parseFloat(normalizedPrice);
      }
    });

    setSubtotal(newSubtotal);

    if (!hasErrors && prices.some(price => price !== '')) {
      const newDiscountPercentage = calculateDiscountPercentage(newSubtotal);
      const newDiscountAmount = (newSubtotal * newDiscountPercentage) / 100;
      const newTotal = newSubtotal - newDiscountAmount;

      setDiscountPercentage(newDiscountPercentage);
      setDiscountAmount(newDiscountAmount);
      setTotal(newTotal);
    } else {
      setDiscountPercentage(0);
      setDiscountAmount(0);
      setTotal(0);
    }
  }, [prices]);

  const handlePriceChange = (index, value) => {
    const filteredValue = value.replace(/[^0-9.,]/g, '');
    
    const newPrices = [...prices];
    newPrices[index] = filteredValue;
    setPrices(newPrices);

    const newErrors = [...errors];
    newErrors[index] = validateInput(filteredValue);
    setErrors(newErrors);
  };

  return {
    prices,
    subtotal,
    discountPercentage,
    discountAmount,
    total,
    errors,
    handlePriceChange
  };
};

export default useDiscountCalculator;
