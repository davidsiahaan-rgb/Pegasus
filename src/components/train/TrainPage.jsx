import { useDispatch, useSelector } from "react-redux";
import BaseButton from "../ui-element/BaseButton";
import BaseCard from "../ui-element/BaseCard";
import BaseFilterHeader from "../ui-element/BaseFilterHeader";
import BaseFilterText from "../ui-element/BaseFilterText";
import BaseInputText from "../ui-element/BaseInputText";
import BaseTable from "../ui-element/BaseTable";
import BaseTitle from "../ui-element/BaseTitle";
import TrainRow from "./TrainRow";
import { useEffect } from "react";
import { getAllTrainsThunk, setName, setPage } from "../../stores/train-slice";
import BasePagination from "../ui-element/BasePagination";
import { Link, Outlet } from "react-router-dom";

export default function TrainPage() {
    const dispatch = useDispatch()
    const {grid, page, totalPages, name} = useSelector(state => state.train)

    useEffect(() => {
       dispatch(getAllTrainsThunk())
    }, [page, name])
    
    const loopRow = (grid) => {
        const elements = []
        for (let row of grid){
            elements.push(<TrainRow key={row.code} {...row}></TrainRow>)
        }
        return (<>{elements}</>)
    }
   
    const switchPage = value => {
        dispatch(setPage(value))
    }

    return(<>
    <BaseTitle>TRAINS</BaseTitle>
    <BaseButton as={Link} to='form'>Insert New</BaseButton>
    <BaseCard>
        <BaseFilterHeader></BaseFilterHeader>
        <BaseFilterText label={'Name'} id={'search-name'} placeholder={"Search by Train's name"}
            value={name} changeEvent={(event) => {
                dispatch(setName(event.target.value))
            }}></BaseFilterText>
    </BaseCard>
    <BaseCard>
        <BaseTable headers={['Action', 'Code', 'Name', 'Max Passenger', 'Description']}>
            {loopRow(grid)}
        </BaseTable>
    </BaseCard>
    <BaseCard>
        <BasePagination page={page} totalPages={totalPages} 
            selectPage={switchPage}></BasePagination>
    </BaseCard>
    <Outlet></Outlet>
    </>)
} 