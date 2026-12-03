export default function ChatBubble({ role, content, time }) {
  const formatTime = (date) => {
    if (!date) return ''
    const d = new Date(date)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className={`flex max-w-[80%] gap-3 ${role === 'user' ? 'items-end justify-end' : 'items-start justify-start'}`}>
      <div className={`p-4 rounded-2xl shadow-sm ${
        role === 'user' ? 'bg-brand-500 text-white' : 'bg-white text-sage-800 border border-gray-100'
      }`}>
        {content}
      </div>
      {time && (
        <span className={`text-xs ${role === 'user' ? 'text-brand-400' : 'text-gray-400'} capitalize`}>
          {formatTime(time)}
        </span>
      )}
    </div>
  )
}