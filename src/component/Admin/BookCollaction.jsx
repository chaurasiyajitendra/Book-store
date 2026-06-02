import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux' 
import { toast } from 'react-toastify'
import { addBook, updateBook, removeBook } from "../../App/features/bookSlice" 

const BookCollaction = () => {
  const dispatch = useDispatch() 
  const books = useSelector((state) => state.book?.books || [])

  // UI Control States
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  
  // Tracking elements targeting an active editing instance matrix
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState({ title: "", author: "", year: "", category: "", price: "", oldPrice: "" })

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: "",
    category: "General",
    price: "",
    oldPrice: ""
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewBook(prev => ({ ...prev, [name]: value }))
  }

  const handleEditInputChange = (e) => {
    const { name, value } = e.target
    setEditFormData(prev => ({ ...prev, [name]: value }))
  }

  // Handle Form Submission (Add Asset to Redux)
  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!newBook.title || !newBook.author || !newBook.price) return

    const bookToAdd = {
      id: `B-${Date.now().toString().slice(-3)}`, 
      ...newBook,
      price: Number(newBook.price),
      oldPrice: newBook.oldPrice ? Number(newBook.oldPrice) : null,
      status: "Available"
    }

    dispatch(addBook(bookToAdd))
    toast.success(`Asset successfully cataloged: ${bookToAdd.id}`)
    
    // Reset structural layout inputs
    setNewBook({ title: "", author: "", year: "", category: "General", price: "", oldPrice: "" })
    setIsFormOpen(false)
  }

  // Initialize Modification Workflow on a Target Item Node
  const startEditing = (book) => {
    setEditingId(book.id)
    setEditFormData({
      title: book.title,
      author: book.author,
      year: book.year,
      category: book.category,
      price: book.price || "",
      oldPrice: book.oldPrice || ""
    })
  }

  // Commit Updated Key/Values directly to Redux State Slice
  const handleEditSubmit = (e, id) => {
    e.preventDefault()
    if (!editFormData.title || !editFormData.author || !editFormData.price) {
      toast.error("Required fields cannot remain blank")
      return
    }

    dispatch(updateBook({ id, ...editFormData }))
    toast.success(`Metadata committed for Node: ${id}`)
    setEditingId(null) 
  }

  const handleDeleteBook = (id) => {
    dispatch(removeBook(id))
    toast.error(`Asset purged from index: ${id}`)
  }

  // Filter calculation matrix
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* ================= UTILITY CONTROLS HEADER ================= */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center pb-6 border-b border-[#e2e8f0]">
        <div className="relative flex-1 max-w-md">
          <input 
            type="text" 
            placeholder="Search index by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-3 pr-10 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-white text-[#111827] outline-none transition-all focus:border-[#111827]"
          />
          <span className="absolute right-3 top-2.5 text-xs font-mono text-[#64748b]">
           {` // q`}
          </span>
        </div>
        
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="text-xs font-mono text-[#111827] font-bold text-left hover:underline"
        >
          {isFormOpen ? "[ - Collapse Registration ]" : "[ + Register New Asset ]"}
        </button>
      </div>

      {/* ================= MINIMALIST REGISTRATION FORM ================= */}
      {isFormOpen && (
        <form 
          onSubmit={handleFormSubmit} 
          className="bg-white border-2 border-[#111827] rounded p-8 space-y-6 max-w-2xl animate-fadeIn"
        >
          <div className="pb-2 border-b border-[#e2e8f0]">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#64748b] uppercase block mb-1">
              Data Entry // Inventory Engine
            </span>
            <h3 className="text-sm font-bold font-mono uppercase text-[#111827]">
              New Book Specification Metadata
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Asset Title *</label>
              <input 
                type="text" 
                name="title"
                required
                placeholder="e.g., Wealth of Nations"
                value={newBook.title}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Author Namespace *</label>
              <input 
                type="text" 
                name="author"
                required
                placeholder="e.g., Adam Smith"
                value={newBook.author}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Publication Year</label>
              <input 
                type="text" 
                name="year"
                placeholder="e.g., 1776"
                value={newBook.year}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">System Category</label>
              <select 
                name="category"
                value={newBook.category}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none appearance-none cursor-pointer"
              >
                <option value="Economics">Economics</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Fiction">Fiction</option>
                <option value="Business">Business</option>
                <option value="General">General Index</option>
              </select>
            </div>

            {/* Price Node Variable */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Listed Value Price (INR) *</label>
              <input 
                type="number" 
                name="price"
                required
                placeholder="e.g., 499"
                value={newBook.price}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>

            {/* Old Price Variable */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Strikethrough Old Price (INR)</label>
              <input 
                type="number" 
                name="oldPrice"
                placeholder="e.g., 999"
                value={newBook.oldPrice}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-2">
            <button 
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="text-xs font-mono text-[#64748b] hover:text-[#111827] transition-colors"
            >
              [ Abort ]
            </button>
            <button 
              type="submit"
              className="px-4 py-2 font-mono text-xs bg-[#111827] text-white rounded hover:bg-[#1f2937] uppercase tracking-wider transition-all"
            >
              [ Commit to Archive ]
            </button>
          </div>
        </form>
      )}

      {/* ================= ASSET GRID DISPLAY / INLINE EDIT MATRIX ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => {
          const isCurrentEditingNode = editingId === book.id;

          return (
            <div 
              key={book.id} 
              className={`bg-white border rounded p-6 flex flex-col justify-between transition-all duration-150 shadow-sm relative group ${
                isCurrentEditingNode ? 'border-2 border-[#111827]' : 'border-[#e2e8f0] hover:border-[#111827]'
              }`}
            >
              {isCurrentEditingNode ? (
                /* INLINE LIVE EDIT FORM */
                <form onSubmit={(e) => handleEditSubmit(e, book.id)} className="space-y-4 w-full h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center font-mono text-[10px] text-[#64748b]">
                      <span>MOD_MODE // {book.id}</span>
                      <select
                        name="category"
                        value={editFormData.category}
                        onChange={handleEditInputChange}
                        className="bg-transparent border-b border-[#e2e8f0] outline-none font-bold text-[#111827] cursor-pointer"
                      >
                        <option value="Economics">Economics</option>
                        <option value="Philosophy">Philosophy</option>
                        <option value="Fiction">Fiction</option>
                        <option value="Business">Business</option>
                        <option value="General">General</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <input 
                        type="text" 
                        name="title"
                        value={editFormData.title}
                        onChange={handleEditInputChange}
                        className="w-full text-sm font-mono px-2 py-1 border border-[#e2e8f0] rounded bg-[#f8fafc]"
                        placeholder="Title scope"
                        required
                      />
                      <input 
                        type="text" 
                        name="author"
                        value={editFormData.author}
                        onChange={handleEditInputChange}
                        className="w-full text-xs font-mono px-2 py-1 border border-[#e2e8f0] rounded bg-[#f8fafc]"
                        placeholder="Author label"
                        required
                      />
                      <input 
                        type="text" 
                        name="year"
                        value={editFormData.year}
                        onChange={handleEditInputChange}
                        className="w-full text-xs font-mono px-2 py-1 border border-[#e2e8f0] rounded bg-[#f8fafc]"
                        placeholder="Year metric"
                      />
                      
                      {/* Price Variable Inputs inside Edit Stack */}
                      <div className="grid grid-cols-2 gap-1 mt-1">
                        <input 
                          type="number" 
                          name="price"
                          value={editFormData.price}
                          onChange={handleEditInputChange}
                          className="w-full text-xs font-mono px-2 py-1 border border-[#e2e8f0] rounded bg-[#f8fafc]"
                          placeholder="Price *"
                          required
                        />
                        <input 
                          type="number" 
                          name="oldPrice"
                          value={editFormData.oldPrice}
                          onChange={handleEditInputChange}
                          className="w-full text-xs font-mono px-2 py-1 border border-[#e2e8f0] rounded bg-[#f8fafc]"
                          placeholder="Old Price"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#f1f5f9] flex justify-end gap-2 mt-4">
                    <button 
                      type="button" 
                      onClick={() => setEditingId(null)}
                      className="text-[10px] font-mono uppercase text-[#64748b] hover:text-[#111827]"
                    >
                      [ cancel ]
                    </button>
                    <button 
                      type="submit" 
                      className="text-[10px] font-mono uppercase font-bold text-emerald-600 hover:text-emerald-700"
                    >
                      [ save ]
                    </button>
                  </div>
                </form>
              ) : (
                /* READ-ONLY CARD RENDERING */
                <>
                  <div>
                    <div className="flex justify-between items-start mb-4 font-mono text-[10px] text-[#64748b] tracking-wider uppercase">
                      <span>{book.id}</span>
                      <span>[{book.category}]</span>
                    </div>

                    <h3 className="text-lg font-light tracking-tight text-[#111827] mb-1 line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#475569] font-medium mb-2">
                      {book.author} {book.year && <span className="font-mono text-[11px] text-[#94a3b8]">({book.year})</span>}
                    </p>

                    {/* Numeric Display Value Element Block */}
                    <div className="mt-3 font-sans text-xs">
                      <span className="font-bold text-[#111827]">₹{book.price}</span>
                      {book.oldPrice && (
                        <span className="text-xs font-mono text-[#94a3b8] line-through ml-2">₹{book.oldPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#f1f5f9] flex justify-between items-center mt-6">
                    <button 
                      onClick={() => handleDeleteBook(book.id)}
                      className="text-[10px] font-mono font-bold text-red-400 hover:text-red-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    >
                      [ Delete Node ]
                    </button>

                    <button 
                      onClick={() => startEditing(book)}
                      className="text-[11px] font-mono text-[#111827] hover:underline font-bold"
                    >
                      [ Edit Metadata ]
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {filteredBooks.length === 0 && (
        <div className="border border-dashed border-[#e2e8f0] rounded p-12 text-center font-mono text-xs text-[#64748b]">
          No library assets match the specified parameters.
        </div>
      )}

    </div>
  )
}

export default BookCollaction