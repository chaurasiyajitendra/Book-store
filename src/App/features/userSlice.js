import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   users : JSON.parse(localStorage.getItem("users")) || [],
   currentUser: JSON.parse(localStorage.getItem("currentUser")) || [],
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: { 
        register: (state, action) => {
            state.users.push(action.payload);
            localStorage.setItem("users", JSON.stringify(state.users));
        },
        login: (state, action) => {
            const { email, password } = action.payload;
            const user = state.users.find(user => user.email === email && user.password === password);
            if (user) {
                state.currentUser = user;
                localStorage.setItem("currentUser", JSON.stringify(state.currentUser));
            }
        },
        logout: (state) => {
            state.currentUser = [];
            localStorage.removeItem("currentUser");
        },
        deleteUser:(state,action)=>{
            const userId = action.payload;
            state.users = state.users.filter(user => user.id !== userId);
            localStorage.setItem("users", JSON.stringify(state.users));
        }
    }
})

export const { register, login, logout, deleteUser } = userSlice.actions;
export default userSlice.reducer;