import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchDiscogsSnapshot = createAsyncThunk(
  'discogs/fetchSnapshot',
  async (_, { rejectWithValue }) => {
    const response = await fetch('http:localhost:8080/api/discogs/snapshot')
    if (!response.ok) {
      const message = `Request failed with status ${response.status}`
      return rejectWithValue(message)
    }

    const data = await response.json()
    return data
  }
)

const initialState = {
  snapshot: null,
  status: 'idle',
  error: null
}

const discogsSlice = createSlice({
  name: 'discogs',
  initialState,
  reducers: {
    resetSnapshot: () => ({ ...initialState })
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiscogsSnapshot.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchDiscogsSnapshot.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.snapshot = action.payload
      })
      .addCase(fetchDiscogsSnapshot.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  }
})

export const { resetSnapshot } = discogsSlice.actions

export const selectDiscogsSnapshot = (state) => state.discogs.snapshot
export const selectDiscogsSummary = (state) => state.discogs.snapshot?.summary
export const selectDiscogsTopValuable = (state) => state.discogs.snapshot?.topValuable
export const selectDiscogsInsights = (state) => state.discogs.snapshot?.collectionInsights
export const selectDiscogsStatus = (state) => state.discogs.status
export const selectDiscogsError = (state) => state.discogs.error

export default discogsSlice.reducer
