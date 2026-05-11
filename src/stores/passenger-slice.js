import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { deletePassengerAPI, getAllPassengersAPI, getOnePassengerAPI, insertPassengerAPI, updatePassengerAPI } from "../services/passenger-service"
import Swal from "sweetalert2"
import {swalError} from "../hooks/swal-option"


const initialState = {
    grid: [],
    page: 1,
    totalPages: null, 
    firstName: '',
    lastName: '',
    selected: {}
}

export const getAllPassengersThunk = createAsyncThunk('passenger/getAllPassenger', 
    async (_, {getState, rejectWithValue}) => {
        const {page, firstName, lastName} = getState().passenger
        try {
            return await getAllPassengersAPI({page,firstName, lastName})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getOnePassengerThunk = createAsyncThunk('passenger/getOnePassenger',
    async (username, {rejectWithValue}) => {
        try {
            return await getOnePassengerAPI(username)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const insertPassengerThunk = createAsyncThunk('passenger/insertPassenger',
    async (payload, {rejectWithValue}) => {
        try {
            return await insertPassengerAPI(payload)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const updatePassengerThunk = createAsyncThunk('passenger/updatePassenger',
    async (payload, {rejectWithValue}) => {
        try {
            return await updatePassengerAPI(payload)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const deletePassengerThunk = createAsyncThunk('passenger/deletePassenger',
    async (username, {rejectWithValue}) => {
        try {
            return await deletePassengerAPI(username)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

const slice = createSlice({
    name: 'passenger',
    initialState,
    reducers:{
        setFirstName(state, action) {
            state.page = 1
            state.firstName = action.payload
        }, 
        setLastName(state, action) {
            state.page = 1
            state.lastName = action.payload
        },
        setPage(state, action){
            state.page = action.payload
        },
        resetSelected(state, action){
            state.selected = {}
        }
    }, 
    extraReducers: builder => {
        builder.addCase(getAllPassengersThunk.fulfilled, (state, action) => {
            Swal.close()
            const {content, pageable:{pageNumber}, totalPages} = action.payload
            state.grid = content
            state.page = pageNumber + 1
            state.totalPages = totalPages
        }).addCase(getAllPassengersThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getOnePassengerThunk.fulfilled, (state, action) => {
            Swal.close()
            state.selected = action.payload
        }).addCase(getOnePassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(insertPassengerThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(insertPassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(updatePassengerThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(updatePassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(deletePassengerThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(deletePassengerThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        })
    }
})

export const {setPage, setFirstName, setLastName, resetSelected} = slice.actions
export default slice.reducer