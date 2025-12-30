import { configureStore } from '@reduxjs/toolkit'
import discogsReducer from './discogsSlice'

export const store = configureStore({
  reducer: {
    discogs: discogsReducer
  }
})

export default store
