import styled from "styled-components"
import BaseButton from "./BaseButton"

const DoubleContainer = styled.div`
    display: flex;
    justify-content: flex-start;

    & > div{
        flex-grow: 1;
    }

    & > div > div{
        display: flex;
        align-items:flex-start;
    }

    .button-container {
        display: flex;
        justify-content: flex-end;
    }

    & span{
        margin-bottom: 10px;
    }

    & span:first-child{
        color: #16a085;
        font-weight: bold;
        min-width: 110px;
        padding-right: 15px;
    }

    & span:last-child{
        padding:0 15px;
        min-width: 150px;
    }
`

export default function BaseDoubleColumnContainer({children}) {
    return(
        <DoubleContainer>
            {children}
        </DoubleContainer>
    )
}