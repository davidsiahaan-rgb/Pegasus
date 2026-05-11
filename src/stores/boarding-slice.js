import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { assignBoardingPassengerAPI, getAllBoardingForAPI, getAllBoardingOnboardAPI, getBoardingTitleAPI, removeBoardingPassengerAPI } from "../services/boarding-service"
import Swal from "sweetalert2"
import { swalError } from "../hooks/swal-option"


const initialState = {
    grid: [],
    page: 1,
    totalPages: null,
    classCode: 'ALL',
    trainName: '',
    departureStation: '',
    departureTime: '',
    header: {}
}

export const getAllBoardingForThunk = createAsyncThunk('boarding/getAllBoardingForThunk', 
    async (username, {rejectWithValue, getState}) => {
        const {page, trainName, departureStation, departureTime, classCode} = getState().boarding
        try {
            return await getAllBoardingForAPI({username, page, trainName, departureStation, departureTime, classCode})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getAllBoardingOnboardThunk = createAsyncThunk('boarding/getAllBoardingOnboard', 
    async ({id, page}, {rejectWithValue}) => {
        try {
            return await getAllBoardingOnboardAPI({id, page})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getBoardingTitleThunk = createAsyncThunk('boarding/getBoardingTitle', 
    async (id, {rejectWithValue}) => {
        try {
            return getBoardingTitleAPI(id)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const assignBoardingPassengerThunk = createAsyncThunk('boarding/assignBoardingPassenger', 
    async ({id, user}, {rejectWithValue}) => {
        try {
            return assignBoardingPassengerAPI({id,user})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const removeBoardingPassengerThunk = createAsyncThunk('boarding/removeBoardingPassenger',
    async ({id, user}, {rejectWithValue}) => {
        try {
            return removeBoardingPassengerAPI({id, user})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

const slice = createSlice({
    name: 'boarding',
    initialState,
    reducers:{
        setClassCode(state, action) {
            state.page = 1
            state.classCode = action.payload
        },
        setTrainName(state, action) {
            state.page = 1
            state.trainName = action.payload
        }, 
        setDepartureStation(state, action) {
            state.page = 1
            state.departureStation = action.payload
        },
        setDepartureTime(state, action) {
            state.page = 1
            state.departureTime = action.payload
        },
        setPage(state, action) {
            state.page = action.payload
        }
    },
    extraReducers: builder => {
        builder.addCase(getAllBoardingOnboardThunk.fulfilled, (state, action) => {
            Swal.close()
            const {content, pageable:{pageNumber}, totalPages} = action.payload
            state.grid = content
            state.page = pageNumber + 1
            state.totalPages = totalPages
        }).addCase(getAllBoardingOnboardThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getBoardingTitleThunk.fulfilled, (state, action) => {
            Swal.close()
            state.header = action.payload
        }).addCase(getBoardingTitleThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(assignBoardingPassengerThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(assignBoardingPassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(removeBoardingPassengerThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(removeBoardingPassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getAllBoardingForThunk.fulfilled, (state, action) => {
            Swal.close()
            const {content, pageNumber, totalPages} = action.payload
            state.grid = content
            state.page = pageNumber + 1
            state.totalPages = totalPages
        }).addCase(getAllBoardingForThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        })
    }
})

export const {setClassCode, setTrainName, setDepartureStation, setDepartureTime, setPage} = slice.actions

export default slice.reducer