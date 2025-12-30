import { configureStore } from '@reduxjs/toolkit'
import discogsReducer from './discogsSlice'
import releasesReducer from './releasesSlice'
import refreshReducer from './refreshSlice'

export const store = configureStore({
  reducer: {
    discogs: discogsReducer,
    releases: releasesReducer,
    refresh: refreshReducer
  }
})

export default store
