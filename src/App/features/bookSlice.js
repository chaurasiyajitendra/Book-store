import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    books : JSON.parse(localStorage.getItem("books")) || []
}

const bookSlice = createSlice({
    name: "book",
    initialState,
    reducers: {
        addBook: (state, action) => {
            state.books.push(action.payload);
            localStorage.setItem("books", JSON.stringify(state.books));
        },
        removeBook: (state, action) => {
            const bookId = action.payload;
            state.books = state.books.filter(book => book.id !== bookId);
            localStorage.setItem("books", JSON.stringify(state.books));
        },
        updateBook: (state, action) => {
            const { id, title, author, year, category ,price, oldPrice } = action.payload;
            const bookIndex = state.books.findIndex(book => book.id === id);
            if (bookIndex !== -1) {
                state.books[bookIndex] = { id, title, author, year, category, price: Number(price), oldPrice: oldPrice ? Number(oldPrice) : null };
            }
            localStorage.setItem("books", JSON.stringify(state.books));
        }
    }
})

export const { addBook, removeBook, updateBook } = bookSlice.actions;
export default bookSlice.reducer;

