import { Link } from "react-router-dom"
import Swal from "sweetalert2"
import { swalDeleteWarning, swalSuccessDelete, swalError } from "../../hooks/swal-option"
import BaseButton from "../ui-element/BaseButton"
import { useDispatch } from "react-redux"
import { getAllTrainsThunk, deleteTrainThunk} from "../../stores/train-slice"

export default function TrainRow({code, name, maxPassengers, description}) {
    const dispatch = useDispatch()

    const remove = async () => {
        Swal.fire(swalDeleteWarning({title: `Delete Train ${code}-${name}`, object:'train', note:"You can't delete this train while there is one or more schedule is exist for this train."}))
            .then(async ({isConfirmed}) => {
                if (isConfirmed) {
                    const {status, data} = await dispatch(deleteTrainThunk(code)).unwrap()
                    if (status === 409) {
                        Swal.fire(swalError({status, message:data}))
                    } else {
                        Swal.fire(swalSuccessDelete({isHardDelete:true})).then(({isConfirmed}) => {
                            if (isConfirmed) {
                                dispatch(getAllTrainsThunk())
                            }
                        })
                    }
                }
            }
        )
    }

    return(<>
    <tr>
        <td>
            <BaseButton as={Link} to={`form/${code}`}>Update</BaseButton>
            <BaseButton onClick={remove}>Remove</BaseButton>
        </td>
        <td>{code}</td>
        <td>{name}</td>
        <td>{maxPassengers}</td>
        <td>{description}</td>
    </tr>
    </>)
    
    
}