import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    phone: '',
    email: '',
    password: '',
    users: [],
    userDetails:{}
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const { phone, email, password } = action.payload
            state.email = email;
            state.password = password;
            state.phone = phone;
        },
        setUsers: (state, action) => {
            console.log(action?.payload)
            state.users = action.payload
        },
        setUserDetails: (state, action) => {
            if (!action.payload) return;
            state.userDetails = action.payload
        }
    }
});

export const { login,setUserDetails,setUsers } = authSlice.actions;
export default authSlice.reducer;