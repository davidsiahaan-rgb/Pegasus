import styled from "styled-components"

const HeaderTitle = styled.h1`
    color:#006266;
    text-align: center;
    display: block;
    margin:30px 0;

    & > .header{
        color:#EE5A24;
    }
`

export default function BaseTitle({children}) {
    return(<HeaderTitle>{children}</HeaderTitle>)
}