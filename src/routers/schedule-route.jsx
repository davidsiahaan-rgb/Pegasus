import SchedulesForm from "../components/schedules/SchedulesForm";
import SchedulesPage from "../components/schedules/SchedulesPage";

export default {
    path: '/schedules',
    element: <SchedulesPage></SchedulesPage>,
    children:[
        {
            path: 'form/:id?',
            element: <SchedulesForm></SchedulesForm>
        }   
    ]
}