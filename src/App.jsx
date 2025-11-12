import React from 'react';
import useDiscountCalculator from "./hooks/useDiscountCalculator";
import PriceInput from "./components/PriceInput";
import ResultsDisplay from "./components/ResultDisplay";

function App() {
  const {
    prices,
    subtotal,
    discountPercentage,
    discountAmount,
    total,
    errors,
    handlePriceChange
  } = useDiscountCalculator();

  // Estilos inline como fallback
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #f0f9ff, #e0f2fe)',
      padding: '32px 16px'
    },
    main: {
      maxWidth: '512px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '12px'
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '18px'
    },
    card: {
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      marginBottom: '24px'
    },
    cardContent: {
      padding: '24px'
    },
    sectionTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '16px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>🧮 Calculadora de Descuentos</h1>
          <p style={styles.subtitle}>Ingresa los precios de los 5 productos</p>
        </div>

        {/* Form Container */}
        <div style={styles.card}>
          <div style={styles.cardContent}>
            {/* Input Section */}
            <div style={{marginBottom: '32px'}}>
              <h2 style={styles.sectionTitle}>Precios de Productos</h2>
              <form style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                {prices.map((price, index) => (
                  <PriceInput
                    key={index}
                    index={index}
                    value={price}
                    error={errors[index]}
                    onChange={handlePriceChange}
                  />
                ))}
              </form>
            </div>

            {/* Results Section */}
            <ResultsDisplay
              subtotal={subtotal}
              discountPercentage={discountPercentage}
              discountAmount={discountAmount}
              total={total}
            />
          </div>
        </div>

        {/* Info Footer */}
        <div style={{textAlign: 'center'}}>
          <div style={{
            background: '#fef3c7',
            border: '1px solid #f59e0b',
            borderRadius: '8px',
            padding: '12px'
          }}>
            <p style={{fontSize: '14px', color: '#92400e', fontWeight: '500'}}>
              💡 Los cálculos se actualizan automáticamente mientras escribes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;