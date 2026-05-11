import { Link, Outlet, useParams } from "react-router-dom";
import BaseButton from "../ui-element/BaseButton";
import BaseCard from "../ui-element/BaseCard";
import BaseFilterDate from "../ui-element/BaseFilterDate";
import BaseFilterDropdown from "../ui-element/BaseFilterDropdown";
import BaseFilterHeader from "../ui-element/BaseFilterHeader";
import BaseFilterText from "../ui-element/BaseFilterText";
import BasePagination from "../ui-element/BasePagination";
import BaseTitle from "../ui-element/BaseTitle";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import PassengerBoardingRow from "./PassengerBoardingRow";
import { getOnePassengerThunk } from "../../stores/passenger-slice";
import { getAllBoardingForThunk, setClassCode, setDepartureStation, setDepartureTime, setPage, setTrainName } from "../../stores/boarding-slice";
import { getAllTrainClassThunk } from "../../stores/schedule-slice";


export default function PassengerBoarding() {
    const {username} = useParams()
    const dispatch = useDispatch()
    const {grid, page, totalPages, trainName, departureStation, departureTime, classCode} = useSelector(state => state.boarding)
    const classOptions = useSelector(state => state.schedule.classOptions)
    const selected = useSelector(state => state.passenger.selected) 

    useEffect(() => {
        dispatch(getAllBoardingForThunk(username))
    }, [page, trainName, departureStation, departureTime, classCode])

    useEffect(() => {
        dispatch(getOnePassengerThunk(username))
    }, [])

    useEffect(() => {
            dispatch(getAllTrainClassThunk())
        }, [])

    const loopRow = (grid) => {
        const elements = []
        for (let row of grid){
            elements.push(<PassengerBoardingRow key={row.id} {...row} user={username}></PassengerBoardingRow>)
        }
        return (<>{elements}</>)
    }
    

    return(<>
    <BaseTitle>Boarding for <span className="header"> {selected.firstName} {selected.lastName} ({selected.username})</span> </BaseTitle>
    <BaseCard>
        <BaseFilterHeader></BaseFilterHeader>
        <div>
            <BaseFilterText label={'Train Name'} id={'search-trainname'} placeholder={"Search by train's name"}
                value={trainName} changeEvent={(event) => {dispatch(setTrainName(event.target.value))}}></BaseFilterText>
        </div>
        <div>
            <BaseFilterText label={'Dept. Station'} id={'search-traindept'} placeholder={"Search by dept. station"}
                value={departureStation} changeEvent={(event) => {dispatch(setDepartureStation(event.target.value))}}></BaseFilterText>
        </div>
        <div>
            <BaseFilterDate label={'Dept. Time'} id={'search-traintime'} placeholder={"Search by dept. time"}
                value={departureTime} changeEvent={(event) => {dispatch(setDepartureTime(event.target.value))}}></BaseFilterDate>
        </div>
        <div>
            <BaseFilterDropdown label={'Class'} id={'train-class'} placeholder={"Serch by class"}
                options={classOptions} selected={classCode} changeEvent={(event) => {dispatch(setClassCode(event.target.value))}}></BaseFilterDropdown>
        </div>
    </BaseCard>
    {loopRow(grid)}
    <BaseCard>
        <BasePagination page={page} totalPages={totalPages} selectPage={(value) => {dispatch(setPage(value))}}></BasePagination>
    </BaseCard>
    <Outlet></Outlet>
    </>)
}