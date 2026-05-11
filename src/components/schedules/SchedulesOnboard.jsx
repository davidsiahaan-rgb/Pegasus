import { useParams } from "react-router-dom";
import BaseCard from "../ui-element/BaseCard";
import BasePagination from "../ui-element/BasePagination";
import BaseTable from "../ui-element/BaseTable";
import BaseTitle from "../ui-element/BaseTitle";
import SchedulesOnboardRow from "./SchedulesOnboardRow";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllBoardingOnboardThunk, getBoardingTitleThunk } from "../../stores/boarding-slice";
import { setPage } from "../../stores/train-slice";


export default function SchedulesOnboard(){
    const {scheduleId} = useParams()
    const dispatch = useDispatch()
    const {grid, page, totalPages, header} = useSelector(state => state.boarding)

    useEffect(() => {
        dispatch(getAllBoardingOnboardThunk({id: scheduleId, page}))
    }, [page])

    useEffect(() => {
        dispatch(getBoardingTitleThunk(scheduleId))
    }, [scheduleId])

    const loopRow = (grid) => {
        const elements = []
        for (let row of grid){
            elements.push(<SchedulesOnboardRow key={row.username} 
                username={row.username} firstname ={row.firstName} lastname ={row.lastName} id={scheduleId}
            ></SchedulesOnboardRow>)
        } return (<>{elements}</>)
    }

    
    return(<>
    <BaseTitle>Passengers of <span className="header">{header.train} to {header.arrival}</span></BaseTitle>
    <BaseCard>
        <BaseTable headers={['Action', 'Username', 'Full Name']}>
            {loopRow(grid)}
        </BaseTable>
    </BaseCard>
    <BaseCard>
        <BasePagination page={page} totalPages={totalPages}
            selectPage={(value) => {dispatch(setPage(value))}}></BasePagination>
    </BaseCard>
    </>)
}