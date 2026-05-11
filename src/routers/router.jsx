import { createBrowserRouter, Navigate } from "react-router-dom"
import RootLayout from "../components/layout/RootLayout"
import trainRoute from "./train-route"
import passengerRoute from "./passenger-route"
import scheduleRoute from "./schedule-route"
import PageNotFound from "../components/layout/PageNotFound"
import SchedulesOnboard from "../components/schedules/SchedulesOnboard"
import PassengerBoarding from "../components/passengers/PassengerBoarding"

export default createBrowserRouter([
    {
        path:'/',
        element: <RootLayout></RootLayout>,
        children:[
            {
                index: true,
                element: <Navigate to="/schedules"></Navigate>
                
            },
            trainRoute,
            passengerRoute,
            scheduleRoute,
            {
                path: '/schedules/onboard/:scheduleId',
                element: <SchedulesOnboard></SchedulesOnboard>
            },
            {
                path: '/passengers/boarding/:username',
                element: <PassengerBoarding></PassengerBoarding>
            }
        ]
    },
    {
        path: "*",
        element: <PageNotFound></PageNotFound>
    }
])
