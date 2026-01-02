import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { buildApiUrl } from '../lib/api'

export const fetchDiscogsSnapshot = createAsyncThunk(
  'discogs/fetchSnapshot',
  async (_, { rejectWithValue }) => {
    const snapshotResponse = await fetch(
      buildApiUrl('/api/discogs/snapshot?top=10')
    )
    const topChangesResponse = await fetch(
      buildApiUrl('/api/discogs/snapshot/top-changes?top=25')
    )
    if (!snapshotResponse.ok) {
      const message = `Request failed with status ${snapshotResponse.status}`
      return rejectWithValue(message)
    }
    if (!topChangesResponse.ok) {
      const message = `Request failed with status ${topChangesResponse.status}`
      return rejectWithValue(message)
    }

    const snapshot = await snapshotResponse.json()
    const topChanges = await topChangesResponse.json()
    return { ...snapshot, topChanges }
  }
)
export const fetchDiscogsTopChanges = createAsyncThunk(
  'discogs/fetchTopChanges',
  async (_, { rejectWithValue }) => {
    const response = await fetch(
      buildApiUrl('/api/discogs/snapshot/top-changes?top=10')
    )
    if (!response.ok) {
      const message = `Request failed with status ${response.status}`
      return rejectWithValue(message)
    }

    const data = await response.json()
    return data
  }
)

const createMetricChange = () => ({
  lastDay: { day: null, delta: null, direction: null, previousValue: null },
  lastWeek: { day: null, delta: null, direction: null, previousValue: null },
  lastMonth: { day: null, delta: null, direction: null, previousValue: null },
  lastYear: { day: null, delta: null, direction: null, previousValue: null }
})

const createSnapshotTemplate = () => ({
  title: 'Discogs Collection Snapshot',
  date: null,
  summary: {
    totalRecordsOwned: null,
    totalRecordsOwnedChange: createMetricChange(),
    averageRecordPrice: null,
    averageRecordPriceChange: createMetricChange(),
    medianRecordPrice: null,
    medianRecordPriceChange: createMetricChange(),
    estimatedFloorValue: null,
    estimatedFloorValueChange: createMetricChange(),
    comparisonEarliestDay: null
  },
  topValuable: {
    totalValue: null,
    items: []
  },
  collectionInsights: {
    mostCommonArtist: { artist: null, count: null },
    mostValuableArtist: { artist: null, value: null },
    highestAveragePriceArtist: { artist: null, average: null },
    mostCommonFormat: { format: null, count: null }
  },
  topChanges: {
    day: null,
    sinceDay: null,
    limit: 0,
    items: []
  }
})

const createInitialState = () => ({
  snapshot: createSnapshotTemplate(),
  status: 'idle',
  error: null
})

const initialState = createInitialState()

const discogsSlice = createSlice({
  name: 'discogs',
  initialState,
  reducers: {
    resetSnapshot: () => createInitialState()
  },
  extraReducers: builder => {
    builder
      .addCase(fetchDiscogsSnapshot.pending, state => {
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
      .addCase(fetchDiscogsTopChanges.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchDiscogsTopChanges.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.snapshot = action.payload
      })
      .addCase(fetchDiscogsTopChanges.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  }
})

export const { resetSnapshot } = discogsSlice.actions

export const selectDiscogsSnapshot = state => state.discogs.snapshot
export const selectDiscogsSummary = state => state.discogs.snapshot?.summary
export const selectDiscogsTopValuable = state =>
  state.discogs.snapshot?.topValuable
export const selectDiscogsInsights = state =>
  state.discogs.snapshot?.collectionInsights
export const selectDiscogsStatus = state => state.discogs.status
export const selectDiscogsError = state => state.discogs.error

export default discogsSlice.reducer
