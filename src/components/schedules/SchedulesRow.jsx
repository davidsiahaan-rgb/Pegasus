import { Link } from "react-router-dom";
import BaseCard from "../ui-element/BaseCard";
import BaseDoubleColumnContainer from "../ui-element/BaseDoubleColumnContainer";
import BaseButton from "../ui-element/BaseButton";
import Swal from "sweetalert2";
import { swalDeleteWarning, swalSuccessDelete } from "../../hooks/swal-option";
import { useDispatch, useSelector } from "react-redux";
import { deleteScheduleThunk, getAllSchedulesThunk } from "../../stores/schedule-slice";
import { useEffect } from "react";


export default function SchedulesRow({id, train, trainClass, occupied, max, departure, arrival, departureTime, duration, cost}) {
    const dispatch = useDispatch()

    const formatCost = (cost) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR'
        }).format(cost)
    }

    const formatTime = (date) => {
        const dayDate = new Date(date).toLocaleDateString('id-ID', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
        const timeDate = new Date(date).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        })
        return `${dayDate} - ${timeDate}`
    }

    const addDuration = (date, duration) => {
        const depTime = new Date(date)
        depTime.setMinutes(depTime.getMinutes() + duration)
        
        return formatTime(depTime)
    }

    const remove = async () => {
        Swal.fire(swalDeleteWarning({title: `Delete Schedule with id ${id}`, object:'schedule', note: "All this schedule's passengers will also be removed."}))
            .then(async ({isConfirmed}) => {
                if (isConfirmed) {
                    const {status, data} = await dispatch(deleteScheduleThunk(id)).unwrap()
                    Swal.fire(swalSuccessDelete({isHardDelete: true})).then(({isConfirmed}) => {
                        if (isConfirmed) {
                            dispatch(getAllSchedulesThunk())
                        }
                    })
                }
            }
        )
    }


    return(
        <BaseCard>
            <BaseDoubleColumnContainer>
                <div>
                    <div>
                        <span>Train</span>
                        <span>{train}</span>
                    </div>
                    <div>
                        <span>Class</span>
                        <span>{trainClass}</span>
                    </div>
                    <div>
                        <span>Passengers</span>
                        <span>{occupied}/{max}</span>
                    </div>
                    <div>
                        <span>Cost</span>
                        <span>{formatCost(cost)}</span>
                    </div>
                </div>
                <div>
                    <div>
                        <span>Dept. Station</span>
                        <span>{departure}</span>
                    </div>
                    <div>
                        <span>Dept. Time</span>
                        <span>{formatTime(departureTime)}</span>
                    </div>
                    <div>
                        <span>Arr. Station</span>
                        <span>{arrival}</span>
                    </div>
                    <div>
                        <span>Arr. Time</span>
                        <span>{addDuration(departureTime, duration)}</span>
                    </div>
                    <div className="button-container">
                        <BaseButton as={Link} to={`form/${id}`}>Update</BaseButton>
                        <BaseButton onClick={remove}>Remove</BaseButton>
                        <BaseButton as={Link} to={`onboard/${id}`}>Passengers</BaseButton>
                    </div>
                </div>
            </BaseDoubleColumnContainer>
        </BaseCard>
    )
}