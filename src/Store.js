import { configureStore } from '@reduxjs/toolkit'
import  information  from './CounterSlice'
import  userinformation  from './Protocol'

export const store = configureStore({
  reducer: {
    name:information,
    name1:userinformation
  }
})