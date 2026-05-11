import { createPortal } from "react-dom";
import BaseModalDialog from "../ui-element/BaseModalDialog";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import BaseInputText from "../ui-element/BaseInputText";
import BaseInputNumber from "../ui-element/BaseInputNumber";
import BaseInputTextArea from "../ui-element/BaseInputTextArea";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Swal from "sweetalert2";
import {swalSuccessUpdate} from "../../hooks/swal-option"
import { getAllTrainsThunk, getOneTrainThunk, insertTrainThunk, resetSelected, updateTrainThunk} from "../../stores/train-slice";


export default function TrainForm() {
    const navigate = useNavigate()
    const {code} = useParams()
    const dispatch = useDispatch()
    const selected = useSelector(state => state.train.selected)
    const {register, handleSubmit, reset, setError, formState:{errors}} = useForm({
        defaultValues:{
            code: '',
            name: '',
            maxPassengers: '',
            description: ''
        }
    })

    useEffect(() => {
        code ? dispatch(getOneTrainThunk(code)) : dispatch(resetSelected())
    }, [code])

    useEffect(() => {
        reset({
            code: selected?.code ?? '',
            name: selected?.name ?? '',
            maxPassengers: selected?.maxPassengers ?? '',
            description: selected?.description ?? ''
        })
    }, [selected])

    const save = async (input) => {
        const {status, data} = await dispatch(code ? updateTrainThunk(input) : insertTrainThunk(input)).unwrap()
        if (status === 422) {
            for (let validation of data){
                let {field, defaultMessage} = validation
                setError(field, {type: 'server', defaultMessage})
            }
        } else {
            Swal.fire(swalSuccessUpdate({status, id: data.code})).then(({isConfirmed}) => {
                dispatch(getAllTrainsThunk())
                navigate('/trains')
            })
        }       
    }

    return createPortal(<>
    <BaseModalDialog title={'Train Form'} form={'train-form'} closeEvent={() => {navigate('/trains')}}>
        <form id="train-form" onSubmit={handleSubmit(save)}>
            <BaseInputText {...register('code')} validation={errors.code?.defaultMessage}
                label={'Code*'} id={'train-code'}></BaseInputText>
            <BaseInputText {...register('name')} validation={errors.name?.defaultMessage}
                label={'Name*'} id={'train-name'}></BaseInputText>
            <BaseInputNumber {...register('maxPassengers')} validation={errors.maxPassengers?.defaultMessage}
                label={'Maximum Passenger*'} id={'train-max'}></BaseInputNumber>
            <BaseInputTextArea {...register('description')}
                label={'Description'} id={'train-desc'}></BaseInputTextArea>
        </form>
    </BaseModalDialog>
    </>, document.getElementById('modal-layer'))
}