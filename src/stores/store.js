import { configureStore } from "@reduxjs/toolkit"
import train from "./train-slice";
import passenger from "./passenger-slice"
import schedule from "./schedule-slice"
import boarding from "./boarding-slice"

const store = configureStore({
    reducer:{
        train,
        passenger,
        schedule,
        boarding
    }
})

export default store