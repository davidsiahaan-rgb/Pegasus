import styled from "styled-components"

const FilterHead = styled.h2`
    font-size: 18px;
    font-style: italic;
    color:#006266;
    margin: 10px 0 20px 0;
`

export default function BaseFilterHeader() {
    return(
        <FilterHead>Filter By</FilterHead>
    )
}

