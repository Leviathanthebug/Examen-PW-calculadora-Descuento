const PriceInput = ({ index, value, error, onChange }) => {
return (
<div className="mb-4">
<label
htmlFor={`price-${index}`}
className="block text-sm font-medium text-gray-700 mb-1"
>
Producto {index + 1}
</label>
<input
id={`price-${index}`}
type="text"
value={value}
onChange={(e) => onChange(index, e.target.value)}
className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
error ? 'border-red-500' : 'border-gray-300'
}`}
placeholder="Ingrese el precio"
/>
{error && (
<p className="mt-1 text-sm text-red-600">{error}</p>
)}
</div>
);
};

export default PriceInput;