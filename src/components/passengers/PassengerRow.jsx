import { Link } from "react-router-dom";
import BaseButton from "../ui-element/BaseButton";
import BaseCard from "../ui-element/BaseCard";
import BaseDoubleColumnContainer from "../ui-element/BaseDoubleColumnContainer";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { swalDeleteWarning, swalError, swalSuccessDelete } from "../../hooks/swal-option";
import { deletePassengerThunk, getAllPassengersThunk } from "../../stores/passenger-slice";



export default function PassengerRow({username, firstName, lastName, gender, birthDate, idNumber, address}) {
    const dispatch =useDispatch()

    if (gender === 'M') {
        gender = 'Male'
    } else if (gender === 'F') {
        gender = 'Female'
    }

    const remove = async () => {
        Swal.fire(swalDeleteWarning({title: `Delete Passenger with username ${username}`, object:'passenger', note: "All this passenger's schedules will also be removed."}))
            .then(async ({isConfirmed}) => {
                if (isConfirmed) {
                    const {status, data} = await dispatch(deletePassengerThunk(username)).unwrap()
                    Swal.fire(swalSuccessDelete({isHardDelete: true})).then(({isConfirmed}) => {
                            if (isConfirmed) {
                                dispatch(getAllPassengersThunk())
                            }
                        }
                    )
                }
            }
        )
    }

    return(<>
    <BaseCard>
        <BaseDoubleColumnContainer>
            <div>
                <div>
                    <span>Username: </span>
                    <span>{username}</span>
                </div>
                <div>
                    <span>Fullname: </span>
                    <span>{firstName} {lastName}</span>
                </div>
                <div>
                    <span>Gender: </span>
                    <span>{gender}</span>
                </div>
            </div>
            <div>
                <div>
                    <span>Birth Date: </span>
                    <span>{birthDate}</span>
                </div>
                <div>
                    <span>Id Number: </span>
                    <span>{idNumber}</span>
                </div>
                <div>
                    <span>Address:</span>
                    <span>{address}</span>
                </div>
                <div className="button-container">
                    <BaseButton as={Link} to={`form/${username}`}>Update</BaseButton>
                    <BaseButton onClick={remove}>Remove</BaseButton>
                    <BaseButton as={Link} to={`boarding/${username}`}>Boarding</BaseButton>
                </div>
            </div>
        </BaseDoubleColumnContainer>
    </BaseCard>
    </>)
}