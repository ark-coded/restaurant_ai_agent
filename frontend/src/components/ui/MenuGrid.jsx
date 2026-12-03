export default function MenuGrid({ items, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(item => (
        <button
          key={item.id}
          className="menu-card p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-brand-500"
          onClick={() => onSelect(item)}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-brand-50 flex items-center justify-center">
              <span className="text-sm font-semibold text-brand-600">{item.name.substring(0, 2).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sage-900 text-sm">{item.name}</p>
              <p className="text-xs text-sage-500 leading-tight">{item.description}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-brand-600 text-sm">₹{item.price}</p>
              {item.stock < 10 && (
                <span className="text-[10px] text-brand-500 block mt-1">Low stock: {item.stock}</span>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}