import TrainForm from "../components/train/TrainForm"
import TrainPage from "../components/train/TrainPage"

export default {
    path: '/trains',
    element: <TrainPage></TrainPage>,
    children:[
        {
            path: 'form/:code?',
            element: <TrainForm></TrainForm>
        }
    ]
}