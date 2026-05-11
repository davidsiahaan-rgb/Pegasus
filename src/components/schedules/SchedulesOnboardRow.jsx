import { useDispatch, useSelector } from "react-redux";
import BaseButton from "../ui-element/BaseButton";
import { getAllBoardingOnboardThunk, removeBoardingPassengerThunk } from "../../stores/boarding-slice";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { swalDeleteWarning, swalSuccessDelete } from "../../hooks/swal-option";


export default function SchedulesOnboardRow({username, firstname, lastname, id}) {
    const dispatch = useDispatch()
    const page = useSelector(state => state.boarding.page)
    const navigate = useNavigate()
    

    const remove = async () => {
        Swal.fire(swalDeleteWarning({title: `Delete ${firstname} ${lastname} from this schedule?`, object:'boarding', note:""}))
            .then(async (isConfirmed) => {
                if (isConfirmed) {
                    const {status, data} = await dispatch(removeBoardingPassengerThunk({id, user:username})).unwrap()
                    Swal.fire(swalSuccessDelete({isHardDelete:false}))
                        .then((isConfirmed) => {
                            if (isConfirmed) {
                                dispatch(getAllBoardingOnboardThunk({id,page}))
                            }
                        })
                }
            })
    }

    return(
    <tr>
        <td>
            <BaseButton onClick ={() => remove()}>Remove</BaseButton>
        </td>
        <td>{username}</td>
        <td>{firstname} {lastname}</td>
    </tr>)
}