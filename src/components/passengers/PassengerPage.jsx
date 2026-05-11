import { Link, Outlet } from "react-router-dom";
import BaseButton from "../ui-element/BaseButton";
import BaseTitle from "../ui-element/BaseTitle";
import BaseCard from "../ui-element/BaseCard";
import BaseFilterHeader from "../ui-element/BaseFilterHeader";
import BaseFilterText from "../ui-element/BaseFilterText";
import PassengerRow from "./PassengerRow";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllPassengersThunk, setFirstName, setLastName, setPage } from "../../stores/passenger-slice";
import BasePagination from "../ui-element/BasePagination";


export default function PassengerPage(){
    const dispatch = useDispatch()
    const {grid, page, totalPages, firstName, lastName} = useSelector(state => state.passenger)

    useEffect(() => {
        dispatch(getAllPassengersThunk())
    }, [page, firstName, lastName])

    const switchPage = value => {
        dispatch(setPage(value))
    }

     const loopRow = (grid) => {
        const elements = []
        for (let row of grid){
            elements.push(<PassengerRow key={row.username} {...row}></PassengerRow>)
        }
        return (<>{elements}</>)
    }

    return(<>
    <BaseTitle>PASSENGERS</BaseTitle>
    <BaseButton as={Link} to='form'>Insert New</BaseButton>
    <BaseCard>
        <BaseFilterHeader></BaseFilterHeader>
        <div>
            <BaseFilterText label={'First Name'} id={'search-firstname'} placeholder={"Search by Passengger's first name"}
                value={firstName} changeEvent={(event) => {
                    dispatch(setFirstName(event.target.value))
                }}></BaseFilterText>
        </div>
        <div>
            <BaseFilterText label={'Last Name'} id={'search-lastname'} placeholder={"Search by Passengger's last name"}
                value={lastName} changeEvent={(event) => {
                    dispatch(setLastName(event.target.value))
                }}></BaseFilterText>
        </div>
    </BaseCard>
    {loopRow(grid)}
    <BaseCard>
        <BasePagination page={page} totalPages={totalPages}
            selectPage={switchPage}></BasePagination>
    </BaseCard>
    <Outlet></Outlet>
    </>)
}