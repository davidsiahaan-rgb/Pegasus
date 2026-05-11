import { createPortal } from "react-dom";
import BaseModalDialog from "../ui-element/BaseModalDialog";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import BaseInputDropdown from "../ui-element/BaseInputDropdown";
import { useEffect, useState } from "react";
import { getAllSchedulesThunk, getAllTrainClassThunk, getOneScheduleThunk, resetSelected, upsertScheduleThunk } from "../../stores/schedule-slice";
import BaseInputNumber from "../ui-element/BaseInputNumber";
import BaseInputDateTime from "../ui-element/BaseInputDateTime";
import Swal from "sweetalert2";
import { swalSuccessUpdate } from "../../hooks/swal-option";
import { useQuery } from "@tanstack/react-query";
import { getAllTrainDropdownAPI, getAllTrainStationAPI } from "../../services/train-service";


export default function SchedulesForm() {
    const [trainDropdown, setTrainDropdown] = useState([])
    const [stationDropdown, setStationDropdown] = useState([])
    const navigate = useNavigate()
    const {id} = useParams()
    const dispatch = useDispatch()
    const {selected, classOptions} = useSelector(state => state.schedule)
     const {register, handleSubmit, reset, setError, formState:{errors}} = useForm({
        defaultValues: {
            id: '',
            trainCode: '',
            trainClassCode: '',
            departureStationId: '',
            arrivalStationId: '',
            departureTime: '',
            duration: '',
            cost: ''
        }
    })

    const {data:stations, isSuccess:stationSuccess} = useQuery({
        queryKey: ['stations'],
        queryFn: () => getAllTrainStationAPI(),
        retry: 1 
    })

    useEffect(() => {
        if (stations) {
            setStationDropdown(stations)
        }
    },[stations])

    const {data:trains, isSuccess:trainSuccess} = useQuery({
        queryKey: ['trains'],
        queryFn: () => getAllTrainDropdownAPI(),
        retry: 1 
    })

    useEffect(() => {
        if (trains) {
            setTrainDropdown(trains)
        }
    },[trains])

    if (trainSuccess || stationSuccess) {
        Swal.close()
    } 

    useEffect(() => {
        id ? dispatch(getOneScheduleThunk(id)) : dispatch(resetSelected())
    }, [id])

    useEffect(() => {
        reset({
            id: selected?.id ?? '',
            trainCode: selected?.trainCode ?? '',
            trainClassCode: selected?.trainClassCode ?? '',
            departureStationId: selected?.departureStationId ?? '',
            arrivalStationId: selected?.arrivalStationId ?? '',
            departureTime: selected?.departureTime ?? '',
            duration: selected?.duration ?? '',
            cost: selected?.cost ?? ''
        })
    }, [selected])

    const save = async (input) => {
        const {status, data} = await dispatch(upsertScheduleThunk(input)).unwrap()
        if (status === 422) {
            for (let validation of data){
                let {field, defaultMessage} = validation
                setError(field, {type: 'server', defaultMessage})
            }           
        } else{
            Swal.fire(swalSuccessUpdate({status, id: data.id})).then(({isConfirmed}) => {
                dispatch(getAllSchedulesThunk())
                navigate('/schedules')
            })
        }
    }

    return createPortal(
        <BaseModalDialog title={'Schedule Form'} form={'schedule-form'} 
            closeEvent={() => {navigate('/schedules')}}>
            <form id="schedule-form" onSubmit={handleSubmit(save)}>
                <input {...register('id')} type="hidden"/>
                <BaseInputDropdown {...register('trainCode')} validation={errors.trainCode?.defaultMessage}
                    label={'Train*'} id={'schedule-train'} placeholder={"Please select Train"}
                    options={trainDropdown} selected={selected?.trainCode}></BaseInputDropdown>
                <BaseInputDropdown {...register('trainClassCode')} validation={errors.trainClassCode?.defaultMessage}
                    label={'Class*'} id={'schedule-class'} placeholder={"Please select Class"}
                    options={classOptions} selected={selected?.trainClassCode}></BaseInputDropdown>
                <BaseInputDropdown {...register('departureStationId')} validation={errors.departureStationId?.defaultMessage}
                    label={'Dept. Station*'} id={'schedule-depstation'} placeholder={"Please select Dept. Station"}
                    options={stationDropdown} selected={selected?.departureStationId}></BaseInputDropdown>
                <BaseInputDropdown {...register('arrivalStationId')} validation={errors.arrivalStationId?.defaultMessage}
                    label={'Arr. Station*'} id={'schedule-arrstation'} placeholder={"Please select Arr. Station"}
                    options={stationDropdown} selected={selected?.arrivalStationId}></BaseInputDropdown>
                <BaseInputDateTime {...register('departureTime')} validation={errors.departureTime?.defaultMessage}
                    label={'Dept. Time*'} id={'schedule-deptime'}></BaseInputDateTime>
                <BaseInputNumber {...register('duration')} validation={errors.duration?.defaultMessage}
                    label={'Duration (min)*'} id={'schedule-duration'}></BaseInputNumber>
                <BaseInputNumber {...register('cost')} validation={errors.cost?.defaultMessage}
                    label={'Cost*'} id={'schedule-cost'}></BaseInputNumber>
            </form>
        </BaseModalDialog>, document.getElementById('modal-layer')
    )
}