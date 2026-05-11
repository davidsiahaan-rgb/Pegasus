import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { deleteScheduleAPI, getAllSchedulesAPI, getOneScheduleAPI, upsertScheduleAPI } from "../services/schedule-service"
import Swal from "sweetalert2"
import { swalError } from "../hooks/swal-option"
import { getAllTrainClassAPI, getAllTrainStationAPI,  getAllTrainDropdownAPI} from "../services/train-service"
import { deletePassengerAPI } from "../services/passenger-service"


const initialState = {
    grid: [],
    page: 1,
    totalPages: null,
    classCode: 'ALL',
    trainName: '',
    departureStation: '',
    departureTime: '',
    selected: {},
    classOptions: []
}

export const getAllSchedulesThunk = createAsyncThunk('schedule/getAllSchedules', 
    async (_, {getState, rejectWithValue}) => {
        const {page, trainName, departureStation, departureTime, classCode} = getState().schedule
        try {
            return await getAllSchedulesAPI({page, trainName, departureStation, departureTime, classCode})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getAllTrainClassThunk = createAsyncThunk('schedule/getAllTrainClass', 
    async (_, {rejectWithValue}) => {
        try {
            return await getAllTrainClassAPI()
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getAllTrainStationThunk = createAsyncThunk('schedule/getAllTrainStation', 
    async (_, {rejectWithValue}) => {
        try {
            return await getAllTrainStationAPI()
        } catch (error) {
            return rejectWithValue(error)
        }
    }
) 

export const getAllTrainNameThunk = createAsyncThunk('schedule/getAllTrainName', 
    async (_, {rejectWithValue}) => {
        try {
            return await getAllTrainDropdownAPI()
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getOneScheduleThunk = createAsyncThunk('schedule/getOneSchedule', 
    async (id, {rejectWithValue}) => {
        try {
            return await getOneScheduleAPI(id)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const upsertScheduleThunk = createAsyncThunk('schedule/upsertScheduleThunk',
    async (id, {rejectWithValue}) => {
        try {
            return await upsertScheduleAPI(id)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const deleteScheduleThunk = createAsyncThunk('schedule/deleteSchedule',
    async (id, {rejectWithValue}) => {
        try {
            return await deleteScheduleAPI(id)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)


const slice = createSlice({
    name: 'schedule',
    initialState,
    reducers: {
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
        setPage(state, action){
            state.page = action.payload
        },
        resetSelected(state, action){
            state.selected = {}
        }
    },
    extraReducers: builder => {
        builder.addCase(getAllSchedulesThunk.fulfilled, (state, action) =>{
            Swal.close()
            const {content, pageNumber, totalPages} = action.payload
            state.grid = content
            state.page = pageNumber + 1
            state.totalPages = totalPages
        }).addCase(getAllSchedulesThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getOneScheduleThunk.fulfilled, (state, action) => {
            Swal.close()
            state.selected = action.payload
        }).addCase(getOneScheduleThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getAllTrainClassThunk.fulfilled, (state, action) =>{
            state.classOptions = action.payload
        }).addCase(getAllTrainClassThunk.rejected, (state, action) =>{
            Swal.close()
            const {status, message} = action.payload
        }).addCase(getAllTrainStationThunk.fulfilled, (state, action) =>{
            Swal.close()
            state.stationOptions = action.payload
        }).addCase(getAllTrainStationThunk.rejected, (state, action) =>{
            Swal.close()
            const {status, message} = action.payload
        }).addCase(getAllTrainNameThunk.fulfilled, (state, action) =>{
            Swal.close()
            state.trainOptions = action.payload
        }).addCase(getAllTrainNameThunk.rejected, (state, action) =>{
            Swal.close()
            const {status, message} = action.payload
        }).addCase(upsertScheduleThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(deleteScheduleThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        })
    }
})

export const {setClassCode, setTrainName, setDepartureStation, setDepartureTime, setPage, resetSelected} = slice.actions
export default slice.reducer