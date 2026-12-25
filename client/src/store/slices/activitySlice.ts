import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getActivity, markSeen } from '@/services/activityService'

export const fetchActivity = createAsyncThunk('activity/fetch', getActivity)
export const markActivitySeen = createAsyncThunk('activity/seen', markSeen)

const activitySlice = createSlice({
    name: 'activity',
    initialState: { hasNew: false },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchActivity.fulfilled, (state, action) => {
                state.hasNew = action.payload
            })
            .addCase(markActivitySeen.fulfilled, (state) => {
                state.hasNew = false
            })
    },
})

export default activitySlice.reducer