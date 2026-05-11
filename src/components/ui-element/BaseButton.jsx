import styled from "styled-components"

const StyleButton = styled.button`
    display: inline-flex;
    background-color: #006266;
    color:white;
    text-decoration: none;
    height: 32px;
    align-items: center;
    padding:0 12px;
    margin: 2px;
    border-radius:6px;
    cursor: pointer;
    box-sizing: border-box;
    border: solid 1px #006266;

    & > i:first-child{
        margin-right: 10px;
    }

    & > i:last-child{
        margin-left: 10px;
    }

    &:hover, 
    &.active{
        color:#006266;
        background-color: white;
    }
`

export default function BaseButton({children, ...props}) {
    return(<StyleButton {...props}>{children}</StyleButton>)
}