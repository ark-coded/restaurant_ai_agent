import React, { useState, useEffect, useRef, useCallback } from 'react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import ChatBubble from '@/components/ui/ChatBubble'
import BtnPrimary from '@/components/ui/BtnPrimary'
import BtnSecondary from '@/components/ui/BtnSecondary'
import InputField from '@/components/ui/InputField'
import MenuGrid from '@/components/ui/MenuGrid'
import OrderSummary from '@/components/ui/OrderSummary'
import EmptyState from '@/components/ui/EmptyState'

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [menuItems, setMenuItems] = useState([])
  const [orderSummary, setOrderSummary] = useState({
    items: [],
    subtotal: 0,
    tax: 0,
    total: 0
  })
  const messagesEndRef = useRef(null)

  // Fetch menu on mount
  useEffect(() => {
    fetch('/api/menu')
      .then(res => res.json())
      .then(data => {
        const formatted = []
        for (const [category, items] of Object.entries(data.menu)) {
          const catName = category.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
          for (const item of items) {
            formatted.push({
              id: item.id,
              name: item.name,
              category: catName,
              price: item.price,
              stock: item.stock,
              description: item.description,
              available: item.available
            })
          }
        }
        setMenuItems(formatted)
      })
      .catch(console.error)
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const sendQuery = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMsg = input
    setInput('')
    setIsLoading(true)

    setMessages(prev => [...prev, { role: 'user', content: userMsg, time: new Date() }])

    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMsg })
      })
      const data = await res.json()

      setMessages(prev => [...prev, { role: 'assistant', content: data.response, time: new Date() }])

      if (data.order_items && data.order_items.length > 0) {
        const items = data.order_items.map(item => ({
          id: item.item_id,
          name: item.item_name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity,
          stock: item.stock
        }))
        const subtotal = items.reduce((sum, item) => sum + item.total, 0)
        setOrderSummary({
          items,
          subtotal,
          tax: subtotal * 0.1,
          total: subtotal * 1.1
        })
      }

      if (data.state.should_end) {
        setMessages(prev => [...prev, { role: 'system', content: 'Thank you for ordering! Your food will be prepared shortly. 👋', time: new Date() }])
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'system', content: `Error: ${err.message}`, time: new Date() }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleMenuItemClick = (item) => {
    const query = `I would like to order ${item.name}`
    setInput(query)
    // Send immediately
    const sendBtn = document.querySelector('form button[type="submit"]')
    if (sendBtn) sendBtn.click()
  }

  const resetConversation = async () => {
    try {
      await fetch('/api/reset', { method: 'POST' })
      setMessages([])
      setOrderSummary({ items: [], subtotal: 0, tax: 0, total: 0 })
      setShowMenu(false)
    } catch (err) {
      console.error('Reset failed:', err)
    }
  }

  return (
    <main className="min-h-screen bg-sage-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-4 py-3 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10L12 6l-6 6v-2a2 2 0 012-2zm-7 5h7m-7 0h5m-5 7v2a2 2 0 01-2 2h-3a2 2 0 01-2-2v-2zm7.56-4.55a2.5 2.5 0 011.78 0m5.66 0a2.5 2.5 0 01.95 1.86M2 12l8.96-8.96a2.5 2.5 0 113.54 3.54L2 15.5l8.96 8.96a2.5 2.5 0 01-3.54 3.54L16 21l-4.95-4.95a2.5 2.5 0 01-3.54-3.54z"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold text-sage-900 text-serif font-display">Verdure</h1>
          </div>
          <BtnSecondary onClick={() => setShowMenu(!showMenu)} className="text-sm">
            Menu
          </BtnSecondary>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto p-4 lg:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-64 gap-6 pt-4">
          {/* Menu Sidebar */}
          {showMenu && menuItems.length > 0 && (
            <aside className="hidden lg:block bg-white border border-gray-200 rounded-2xl shadow-sm max-h-[calc(100vh-220px)] overflow-y-auto">
              <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h2 className="text-lg font-semibold text-sage-900 text-serif font-display">Our Menu</h2>
              </div>
              <div className="space-y-1 p-4">
                {menuItems.map(item => (
                  <button
                    key={item.id}
                    className={`menu-card p-4 rounded-xl text-left transition-all duration-200 hover:bg-brand-50 ${
                      orderSummary.items.some(o => o.id === item.id) ? 'bg-brand-50 text-brand-600 font-medium' : ''
                    }`}
                    onClick={() => handleMenuItemClick(item)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-lg flex-shrink-0 bg-gray-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-sage-600">{item.name.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sage-900 text-sm">{item.name}</p>
                        <p className="text-xs text-sage-500">{item.description}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-bold text-brand-600 text-lg">₹{item.price}</p>
                        {item.stock < 10 && (
                          <span className="text-xs text-brand-500">Low stock: {item.stock} left</span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </aside>
          )}

          {/* Chat Area */}
          <div className="space-y-4">
            {messages.length === 0 && !showMenu && (
              <EmptyState />
            )}

            {messages.map((msg, idx) => (
              <div key={idx} className={`flex max-w-[80%] ${msg.role === 'user' ? 'items-end justify-end' : 'items-start justify-start'}`}>
                <ChatBubble role={msg.role} content={msg.content} time={msg.time} />
              </div>
            ))}

            {messages.some(m => m.role === 'system') && (
              <div className="text-center py-6">
                <p className="text-sm text-sage-500">{messages.filter(m => m.role === 'system').pop()?.content || ''}</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {orderSummary.items.length > 0 && (
            <div className="col-span-full">
              <OrderSummary items={orderSummary.items} subtotal={orderSummary.subtotal} tax={orderSummary.tax} total={orderSummary.total} onClear={() => setOrderSummary({ items: [], subtotal: 0, tax: 0, total: 0 })} />
            </div>
          )}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={sendQuery} className="border-t border-gray-200 bg-white px-4 py-4 sticky bottom-0">
        <div className="max-w-7xl mx-auto flex gap-3">
          <InputField
            type="text"
            placeholder="Tell me what you'd like to order..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={isLoading}
          />
          <BtnPrimary type="submit" disabled={isLoading || !input.trim()}>
            {isLoading ? 'Sending...' : 'Send'}
          </BtnPrimary>
        </div>
      </form>
    </main>
  )
}
