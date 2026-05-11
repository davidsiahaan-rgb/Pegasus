import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { deleteTrainAPI, getAllTrainsAPI, getOneTrainAPI, insertTrainAPI, updateTrainAPI } from "../services/train-service";
import Swal from "sweetalert2";
import {swalError, swalPending} from "../hooks/swal-option"
const initialState = {
    grid: [],
    page: 1,
    totalPages: null, 
    name: '',
    selected: {}
}

export const getAllTrainsThunk = createAsyncThunk('train/getAllTrains', 
    async (_, {getState, rejectWithValue}) => {
        const {page, name} = getState().train
        try {
            return await getAllTrainsAPI({page, name})
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getOneTrainThunk = createAsyncThunk('train/getOneTrain', 
    async (code, {rejectWithValue}) => {
        try {
            return await getOneTrainAPI(code)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const insertTrainThunk = createAsyncThunk('train/insertTrain', 
    async (payload, {rejectWithValue}) => {
        try {
            return await insertTrainAPI(payload)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const updateTrainThunk = createAsyncThunk('train/updateTrain', 
    async (payload, {rejectWithValue}) => {
        try {
            return await updateTrainAPI(payload)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const deleteTrainThunk = createAsyncThunk('train/deleteTrain',
    async (code, {rejectWithValue}) => {
        try {
            return await deleteTrainAPI(code)
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

const slice = createSlice({
    name: 'train',
    initialState,
    reducers: {
        setName(state, action){
            state.page = 1
            state.name = action.payload
        },
        setPage(state, action){
            state.page = action.payload
        },
        resetSelected(state, action){
            state.selected = {}
        }
    },
    extraReducers: builder => {
        builder.addCase(getAllTrainsThunk.fulfilled, (state, action) => {
            Swal.close()
            const {content, pageable:{pageNumber}, totalPages} = action.payload
            state.grid = content
            state.page = pageNumber + 1
            state.totalPages = totalPages
        }).addCase(getAllTrainsThunk.rejected, (state, action) => {
            console.log('masuk rejected');
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(getOneTrainThunk.fulfilled, (state, action) => {
            Swal.close()
            state.selected = action.payload
        }).addCase(getOneTrainThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(insertTrainThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(insertTrainThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(deleteTrainThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(deleteTrainThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        }).addCase(updateTrainThunk.fulfilled, (state, action) => {
            Swal.close()
        }).addCase(updateTrainThunk.rejected, (state, action) => {
            Swal.close()
            const {status, message} = action.payload
            Swal.fire(swalError({status, message}))
        })
    }
})

export const {setName, setPage, resetSelected} = slice.actions

export default slice.reducer