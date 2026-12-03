export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-brand-50 flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path className="stroke-2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-sage-900 text-serif font-display mb-2">Welcome to Verdure</h2>
      <p className="text-sage-600 max-w-sm mb-8">
        Your AI-powered vegetarian restaurant assistant. Browse our menu and place orders with natural language.
      </p>
      <p className="text-sage-500 text-sm">
        Try: "I want to order Crispy Paneer Tikka and Butter Naan"
      </p>
    </div>
  )
}