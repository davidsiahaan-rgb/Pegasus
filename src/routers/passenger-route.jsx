import PassengerForm from "../components/passengers/PassengerForm";
import PassengerPage from "../components/passengers/PassengerPage";

export default {
    path: '/passengers',
    element: <PassengerPage></PassengerPage>,
    children:[
        {
            path: 'form/:username?',
            element: <PassengerForm></PassengerForm>
        }   
    ]
}