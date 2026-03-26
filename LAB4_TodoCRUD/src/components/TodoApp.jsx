import { useState } from 'react'
import TodoItem from './TodoItem'
import '../index.css'

function TodoApp() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')  // 'all' | 'active' | 'done'

  //  CREATE 
  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
    setInput('')
  }

  // UPDATE (toggle done) 
  const toggleDone = (id) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    )
  }

  // UPDATE (edit text) 
  const updateText = (id, newText) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, text: newText } : t)
    )
  }

  // DELETE 
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  //FILTER 
  const visible = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const remaining = todos.filter(t => !t.done).length

  return (
    <div className="max-w-xl mx-auto my-12 px-6">
      <h1 className="text-3xl font-light mb-8 text-neutral-800">Todo</h1>

      {/* Add form */}
      <div className="flex gap-2 mb-8">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-2 bg-white border border-neutral-200 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all placeholder:text-neutral-400"
        />
        <button
          onClick={addTodo}
          className="px-6 py-2 bg-neutral-900 text-white rounded-md hover:bg-neutral-800 transition-colors cursor-pointer text-sm font-medium"
        >
          Add
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-4 mb-8">
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-sm transition-colors cursor-pointer ${filter === f
                ? 'text-neutral-900 font-medium underline underline-offset-8 decoration-2'
                : 'text-neutral-500 hover:text-neutral-800'
              }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {visible.length === 0 ? (
          <p className="text-neutral-400 text-sm py-4 italic">No items to show.</p>
        ) : (
          visible.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleDone}
              onUpdate={updateText}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {/* Summary */}
      {todos.length > 0 && (
        <p className="mt-8 text-neutral-400 text-xs tracking-wide uppercase">
          {remaining} item{remaining !== 1 ? 's' : ''} left
        </p>
      )}
    </div>
  )
}

export default TodoApp
