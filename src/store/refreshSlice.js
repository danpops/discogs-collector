import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_BASE = 'http://localhost:8080'

const parseJson = async response => {
  try {
    return await response.json()
  } catch (error) {
    return null
  }
}

const buildUrl = statusUrl => {
  if (!statusUrl) return null
  return statusUrl.startsWith('http') ? statusUrl : `${API_BASE}${statusUrl}`
}

export const startRefresh = createAsyncThunk(
  'refresh/start',
  async (params = {}, { rejectWithValue }) => {
    try {
      const body = {}
      if (params.day) body.day = params.day
      if (params.force !== undefined) body.force = params.force

      const response = await fetch(`${API_BASE}/api/discogs/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: Object.keys(body).length ? JSON.stringify(body) : undefined
      })

      const data = await parseJson(response)

      if (response.status === 202) {
        return { kind: 'accepted', payload: data }
      }

      if (response.status === 409) {
        return { kind: 'conflict', payload: data }
      }

      const message =
        data?.error || `Request failed with status ${response.status}`
      return rejectWithValue(message)
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to start refresh')
    }
  }
)

export const fetchRefreshStatus = createAsyncThunk(
  'refresh/fetchStatus',
  async ({ jobId, statusUrl }, { rejectWithValue }) => {
    if (!jobId && !statusUrl) {
      return rejectWithValue('Missing jobId or statusUrl')
    }

    try {
      const targetUrl =
        buildUrl(statusUrl) || `${API_BASE}/api/discogs/refresh/${jobId}`

      const response = await fetch(targetUrl)
      if (!response.ok) {
        return rejectWithValue(
          `Request failed with status ${response.status}`
        )
      }

      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch job status')
    }
  }
)

export const fetchRefreshOverview = createAsyncThunk(
  'refresh/fetchOverview',
  async ({ limit } = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams()
      if (limit) query.set('limit', limit)
      const response = await fetch(
        `${API_BASE}/api/discogs/refresh${
          query.toString() ? `?${query.toString()}` : ''
        }`
      )

      if (!response.ok) {
        return rejectWithValue(
          `Request failed with status ${response.status}`
        )
      }

      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch jobs')
    }
  }
)

const initialState = {
  activeJob: null,
  statusUrl: null,
  lastMessage: null,
  startStatus: 'idle',
  startError: null,
  jobStatus: 'idle',
  jobError: null,
  overview: { active: null, recent: [] },
  overviewStatus: 'idle',
  overviewError: null
}

const refreshSlice = createSlice({
  name: 'refresh',
  initialState,
  reducers: {
    clearRefreshError: state => {
      state.startError = null
      state.jobError = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(startRefresh.pending, state => {
        state.startStatus = 'loading'
        state.startError = null
      })
      .addCase(startRefresh.fulfilled, (state, action) => {
        const { kind, payload } = action.payload || {}
        state.startStatus = kind === 'conflict' ? 'conflict' : 'succeeded'
        state.startError = null
        state.lastMessage = payload?.message || payload?.error || null
        state.statusUrl = payload?.statusUrl || state.statusUrl
        if (payload?.job) {
          state.activeJob = payload.job
        } else if (payload?.activeJob) {
          state.activeJob = payload.activeJob
        }
      })
      .addCase(startRefresh.rejected, (state, action) => {
        state.startStatus = 'failed'
        state.startError = action.payload || action.error.message
      })
      .addCase(fetchRefreshStatus.pending, state => {
        state.jobStatus = 'loading'
        state.jobError = null
      })
      .addCase(fetchRefreshStatus.fulfilled, (state, action) => {
        state.jobStatus = 'succeeded'
        state.activeJob = action.payload
      })
      .addCase(fetchRefreshStatus.rejected, (state, action) => {
        state.jobStatus = 'failed'
        state.jobError = action.payload || action.error.message
      })
      .addCase(fetchRefreshOverview.pending, state => {
        state.overviewStatus = 'loading'
        state.overviewError = null
      })
      .addCase(fetchRefreshOverview.fulfilled, (state, action) => {
        state.overviewStatus = 'succeeded'
        state.overview = action.payload || { active: null, recent: [] }
        if (action.payload?.active) {
          state.activeJob = action.payload.active
          state.statusUrl = `/api/discogs/refresh/${action.payload.active.id}`
        }
      })
      .addCase(fetchRefreshOverview.rejected, (state, action) => {
        state.overviewStatus = 'failed'
        state.overviewError = action.payload || action.error.message
      })
  }
})

export const { clearRefreshError } = refreshSlice.actions

export const selectActiveJob = state => state.refresh.activeJob
export const selectRefreshStatusUrl = state => state.refresh.statusUrl
export const selectRefreshMessage = state => state.refresh.lastMessage
export const selectRefreshStartStatus = state => state.refresh.startStatus
export const selectRefreshStartError = state => state.refresh.startError
export const selectRefreshJobStatus = state => state.refresh.jobStatus
export const selectRefreshJobError = state => state.refresh.jobError
export const selectRefreshOverview = state => state.refresh.overview
export const selectRefreshOverviewStatus = state => state.refresh.overviewStatus
export const selectRefreshOverviewError = state => state.refresh.overviewError

export default refreshSlice.reducer
