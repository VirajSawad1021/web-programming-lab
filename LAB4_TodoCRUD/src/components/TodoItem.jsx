import { useState } from 'react'

// Props: todo, onToggle, onUpdate, onDelete
function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing]   = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const saveEdit = () => {
    const trimmed = editText.trim()
    if (trimmed) onUpdate(todo.id, trimmed)
    setEditing(false)
  }

  const cancelEdit = () => {
    setEditText(todo.text)
    setEditing(false)
  }

  return (
    <div
      className={`flex items-center gap-4 px-4 py-3 rounded-lg border transition-all duration-200 ${
        todo.done ? 'bg-neutral-50/50 border-neutral-100' : 'bg-white border-neutral-200 hover:border-neutral-300 shadow-sm shadow-black/[0.02]'
      }`}
    >
      {/* Done checkbox */}
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-400 cursor-pointer accent-neutral-800"
      />

      {/* Text or inline edit */}
      {editing ? (
        <div className="flex-1 flex gap-2">
          <input
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') saveEdit()
              if (e.key === 'Escape') cancelEdit()
            }}
            autoFocus
            className="flex-1 px-2 py-1 text-sm border-b border-neutral-400 focus:outline-none bg-transparent"
          />
          <button 
            onClick={saveEdit} 
            className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors uppercase cursor-pointer"
          >
            Save
          </button>
          <button 
            onClick={cancelEdit} 
            className="text-xs font-semibold text-neutral-400 hover:text-neutral-600 transition-colors uppercase cursor-pointer"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-between group">
          <span
            className={`text-sm transition-all duration-200 ${
              todo.done ? 'line-through text-neutral-400' : 'text-neutral-700'
            }`}
          >
            {todo.text}
          </span>
          <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => setEditing(true)} 
              className="text-xs font-semibold text-neutral-400 hover:text-neutral-900 transition-colors uppercase cursor-pointer"
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(todo.id)} 
              className="text-xs font-semibold text-red-300 hover:text-red-500 transition-colors uppercase cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoItem
