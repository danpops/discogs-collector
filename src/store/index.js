import { configureStore } from '@reduxjs/toolkit'
import discogsReducer from './discogsSlice'
import releasesReducer from './releasesSlice'

export const store = configureStore({
  reducer: {
    discogs: discogsReducer,
    releases: releasesReducer
  }
})

export default store
