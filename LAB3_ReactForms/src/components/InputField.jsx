// Custom reusable Input component
// Props: label, type, value, onChange, placeholder
function InputField({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium text-gray-600">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder ?? label}
        className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[0.95rem] transition-all duration-200 bg-gray-50 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-1 focus:ring-gray-900"
      />
    </div>
  )
}

export default InputField
