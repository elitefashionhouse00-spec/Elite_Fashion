import { createSlice } from '@reduxjs/toolkit'

export const userinformation = createSlice({
    name: 'info',
    initialState: {
        value: localStorage.getItem("user")?JSON.parse(localStorage.getItem("user")):null
    },
    reducers: {
        userinfo: (state,action)=>{
            state.value = action.payload
        },
    }
})


export const { userinfo } = userinformation.actions



export default userinformation.reducer