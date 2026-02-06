    import { createSlice } from "@reduxjs/toolkit";

    const initialState = {
        userData:null,
        authStatus:false
    }

    const authService = createSlice({
        name:"authService",
        initialState,
        reducers:{
            login: (state,action) => {
                state.userData=action.payload;
                state.authStatus=true;
            },
            logout: (state,action) => {
            state.userData=null;
            state.authStatus=false;  
            }
        }

    })

    export const {login,logout} = authService.actions;

    export default authService.reducer