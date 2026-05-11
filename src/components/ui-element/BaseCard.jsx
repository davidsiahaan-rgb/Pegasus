import styled from "styled-components"

const CardContainer = styled.div`
    box-shadow: rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;
    background-color: white;
    box-sizing: border-box;
    padding: 15px;
    border-radius: 8px;
    margin-top: 15px;
`

export default function BaseCard({children}) {
    return(<CardContainer>{children}</CardContainer>)
}