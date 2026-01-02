import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { buildApiUrl } from '../lib/api'

export const fetchReleases = createAsyncThunk(
  'releases/fetchList',
  async (params = {}, { rejectWithValue }) => {
    const { page = 1, search, day } = params
    const query = new URLSearchParams()
    query.set('page', page)
    if (search) query.set('search', search)
    if (day) query.set('day', day)

    const response = await fetch(
      buildApiUrl(`/api/releases?${query.toString()}`)
    )
    if (!response.ok) {
      return rejectWithValue(`Request failed with status ${response.status}`)
    }
    return response.json()
  }
)

export const fetchReleaseById = createAsyncThunk(
  'releases/fetchById',
  async ({ releaseId, day }, { rejectWithValue }) => {
    const query = new URLSearchParams()
    if (day) query.set('day', day)
    const detailResponse = await fetch(
      buildApiUrl(`/api/releases/${releaseId}${
        query.toString() ? `?${query.toString()}` : ''
      }`)
    )
    const historyResponse = await fetch(
      buildApiUrl(`/api/releases/${releaseId}/history`)
    )

    if (!detailResponse.ok) {
      return rejectWithValue(
        `Request failed with status ${detailResponse.status}`
      )
    }
    if (!historyResponse.ok) {
      return rejectWithValue(
        `History request failed with status ${historyResponse.status}`
      )
    }

    const detail = await detailResponse.json()
    const history = await historyResponse.json()

    return {
      ...detail,
      releaseId: detail.releaseId ?? Number(releaseId),
      statsHistory: history?.statsHistory || []
    }
  }
)

const initialState = {
  list: {
    items: [],
    day: null,
    total: 0,
    page: 1,
    pageSize: 50
  },
  status: 'idle',
  error: null,
  details: {},
  detailStatus: {},
  detailError: {}
}

const releasesSlice = createSlice({
  name: 'releases',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchReleases.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchReleases.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const incoming = action.payload
        const isFirstPage = !incoming.page || incoming.page === 1
        const mergedItems = isFirstPage
          ? incoming.items || []
          : [...(state.list.items || []), ...(incoming.items || [])]

        state.list = {
          ...state.list,
          ...incoming,
          items: mergedItems
        }
      })
      .addCase(fetchReleases.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(fetchReleaseById.pending, (state, action) => {
        const id = action.meta.arg.releaseId
        state.detailStatus[id] = 'loading'
        state.detailError[id] = null
      })
      .addCase(fetchReleaseById.fulfilled, (state, action) => {
        const id = action.payload.releaseId || action.meta.arg.releaseId
        state.detailStatus[id] = 'succeeded'
        state.details[id] = action.payload
      })
      .addCase(fetchReleaseById.rejected, (state, action) => {
        const id = action.meta.arg.releaseId
        state.detailStatus[id] = 'failed'
        state.detailError[id] = action.payload || action.error.message
      })
  }
})

export const selectReleaseList = state => state.releases.list
export const selectReleaseListItems = state => state.releases.list.items || []
export const selectReleaseListStatus = state => state.releases.status
export const selectReleaseListError = state => state.releases.error
export const selectReleaseDetail = (state, releaseId) =>
  state.releases.details[releaseId]
export const selectReleaseDetailStatus = (state, releaseId) =>
  state.releases.detailStatus[releaseId]
export const selectReleaseDetailError = (state, releaseId) =>
  state.releases.detailError[releaseId]

export default releasesSlice.reducer
