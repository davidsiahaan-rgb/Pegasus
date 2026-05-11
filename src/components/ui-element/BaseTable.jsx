import styled from "styled-components"

const GeneralTable = styled.table`
    width: 100%;
    border-collapse: collapse;

    & thead th{
        text-align: left;
        padding: 10px;
        color: #16a085;
    }

    & tbody td{
        padding: 10px;
        border-bottom: #16a085 solid 1px;
    }

    & tbody td:first-child{
        border-bottom: none;
    }

    & tbody tr:last-child td{
        border-bottom:none;
    }
`

function loopHeaders(headers){
    const elements = [];
    for(let header of headers){
        elements.push(
            <th key={header}>{header}</th>
        );
    }
    return (
        <tr>
            {elements}
        </tr>
    );
}

export default function BaseTable({headers, children}) {
    return (
        <GeneralTable>
            <thead>
                {loopHeaders(headers)}
            </thead>
            <tbody>
                {children}
            </tbody>
        </GeneralTable>
    )
}