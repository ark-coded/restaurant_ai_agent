export default function OrderSummary({ items, subtotal, tax, total, onClear }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm border-t-4 brand-600">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sage-900 text-serif font-display">Order Summary</h3>
        <button onClick={onClear} className="text-sm text-brand-500 hover:underline">
          Clear
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm text-sage-700">
            <span className="font-medium">{item.name}</span>
            <span>×{item.quantity}</span>
            <span className="font-bold">₹{item.total}</span>
          </div>
        ))}
      </div>
      <div className="w-full border-t border-gray-200 pt-3 mt-2">
        <div className="flex justify-between text-sm font-medium">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-xs text-sage-500">
          <span>Tax (10%)</span>
          <span>₹{tax}</span>
        </div>
      </div>
      <div className="flex justify-between font-bold text-lg mt-3">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
      <button
        onClick={() => window.location.href = '/api/reset'}
        className="btn-primary w-full mt-3"
      >
        Place New Order
      </button>
    </div>
  )
}