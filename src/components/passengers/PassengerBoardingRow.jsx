import { Link, useNavigate, useParams } from "react-router-dom";
import BaseCard from "../ui-element/BaseCard";
import BaseDoubleColumnContainer from "../ui-element/BaseDoubleColumnContainer";
import BaseButton from "../ui-element/BaseButton";
import Swal from "sweetalert2";
import { swalDeleteWarning, swalSuccessDelete } from "../../hooks/swal-option";
import { useDispatch, useSelector } from "react-redux";
import { deleteScheduleThunk, getAllSchedulesThunk } from "../../stores/schedule-slice";
import { useEffect } from "react";
import { assignBoardingPassengerThunk } from "../../stores/boarding-slice";


export default function PassengerBoardingRow({id, train, trainClass, occupied, max, departure, arrival, departureTime, duration, cost, user}) {
    const dispatch = useDispatch()
    const navigate = useNavigate()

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

    const assign = async () => {
            const data = await dispatch(assignBoardingPassengerThunk({id, user})).unwrap()
            navigate(`/schedules/onboard/${data.id}`);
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
                        <BaseButton onClick={() => assign()}>Assign</BaseButton>
                    </div>
                </div>
            </BaseDoubleColumnContainer>
        </BaseCard>
    )
}