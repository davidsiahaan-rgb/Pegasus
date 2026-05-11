import { Link, Outlet } from "react-router-dom";
import BaseButton from "../ui-element/BaseButton";
import BaseCard from "../ui-element/BaseCard";
import BaseFilterDate from "../ui-element/BaseFilterDate";
import BaseFilterDropdown from "../ui-element/BaseFilterDropdown";
import BaseFilterHeader from "../ui-element/BaseFilterHeader";
import BaseFilterText from "../ui-element/BaseFilterText";
import BasePagination from "../ui-element/BasePagination";
import BaseTitle from "../ui-element/BaseTitle";
import SchedulesRow from "./SchedulesRow";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllSchedulesThunk, setPage, setTrainName, setDepartureStation, setDepartureTime, setClassCode, getAllTrainClassThunk } from "../../stores/schedule-slice";


export default function SchedulesPage() {
    const dispatch = useDispatch()
    const {grid, page, totalPages, trainName, departureStation, departureTime, classCode, classOptions} = useSelector(state => state.schedule)

    useEffect(() => {
        dispatch(getAllSchedulesThunk())
    }, [page, trainName, departureStation, departureTime, classCode])

    useEffect(() => {
        dispatch(getAllTrainClassThunk())
    }, [])

    const loopRow = (grid) => {
        const elements = []
        for (let row of grid){
            elements.push(<SchedulesRow key={row.id} {...row}></SchedulesRow>)
        }
        return (<>{elements}</>)
    }
    

    return(<>
    <BaseTitle>SCHEDULES</BaseTitle>
    <BaseButton as={Link} to={'form'}>Insert New</BaseButton>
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