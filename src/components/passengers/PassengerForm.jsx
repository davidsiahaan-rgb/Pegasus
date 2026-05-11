import { createPortal } from "react-dom";
import BaseModalDialog from "../ui-element/BaseModalDialog";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import BaseInputText from "../ui-element/BaseInputText";
import BaseInputTextArea from "../ui-element/BaseInputTextArea";
import { useEffect } from "react";
import { getOnePassengerThunk, getAllPassengersThunk, insertPassengerThunk, updatePassengerThunk, resetSelected } from "../../stores/passenger-slice"
import BaseInputDate from "../ui-element/BaseInputDate";
import BaseInputDropdown from "../ui-element/BaseInputDropdown";
import Swal from "sweetalert2";
import { swalSuccessUpdate } from "../../hooks/swal-option";


export default function PassengerForm() {
    const navigate = useNavigate()
    const {username} = useParams()
    const dispatch = useDispatch()
    const selected = useSelector(state => state.passenger.selected)
    const {register, handleSubmit, reset, setError, formState:{errors}} = useForm({
        defaultValues:{
            username: '',
            firstName: '',
            lastName: '',
            gender: '',
            birthDate: '',
            idNumber: '',
            address: ''
        }
    })
    
    const genders = [
        {
            value: 'M', 
            text: 'Male'
        },
        {
            value: 'F', 
            text: 'Female'
        }
    ]

    useEffect(() => {
        username ? dispatch(getOnePassengerThunk(username)) : dispatch(resetSelected())
    }, [username])

    useEffect(() => {
        reset({
            username: selected?.username ?? '',
            firstName: selected?.firstName ?? '',
            lastName: selected?.lastName ?? '',
            gender: selected?.gender ?? '',
            birthDate: selected?.birthDate ?? '',
            idNumber: selected?.idNumber ?? '',
            address: selected?.address ?? ''
        })
    }, [selected])

    const save = async (input) => {
        const {status, data} = await dispatch(username ? updatePassengerThunk(input) : insertPassengerThunk(input)).unwrap()
        if (status === 422) {            
            for (let validation of data){
                let {field, defaultMessage} = validation
                setError(field, {type: 'server', defaultMessage})
            }
        } else {
            Swal.fire(swalSuccessUpdate({status, id: data.username})).then(({isConfirmed}) => {
                dispatch(getAllPassengersThunk())
                navigate('/passengers')
            })
        }
    }

    return createPortal(<>
    <BaseModalDialog title={'Passenger Form'} form={'passenger-form'} 
        closeEvent={() => {navigate('/passengers')}}>
        <form id="passenger-form" onSubmit={handleSubmit(save)}>
            <BaseInputText {...register('username')} validation={errors.username?.defaultMessage}
                label={'Username*'} id={'passenger-username'} disabled='true'></BaseInputText>
            <BaseInputText {...register('firstName')} validation={errors.firstName?.defaultMessage}
                label={'First Name*'} id={'passenger-firstname'}></BaseInputText>
            <BaseInputText {...register('lastName')} validation={errors.lastName?.defaultMessage}
                label={'Last Name'} id={'passenger-lastname'}></BaseInputText>
            <BaseInputDropdown {...register('gender')} validation={errors.gender?.defaultMessage}
                label={'Gender*'} id={'passenger-gender'} placeholder={'Please Select your gender'}
                options={genders} selected={selected?.gender}></BaseInputDropdown>
            <BaseInputDate {...register('birthDate')} validation={errors.birthDate?.defaultMessage}
                label={'Birth Date*'} id={'passenger-birthday'}></BaseInputDate>
            <BaseInputText {...register('idNumber')} validation={errors.idNumber?.defaultMessage}
                label={'Id Number*'} id={'passenger-idnumber'}></BaseInputText>
            <BaseInputTextArea {...register('address')}
                label={'Address'} id={'passenger-address'}></BaseInputTextArea>
        </form>
    </BaseModalDialog>
    </>, document.getElementById('modal-layer'))
}