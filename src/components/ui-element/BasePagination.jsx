import styled from "styled-components"

const PagingContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    & > .info{
        color: #006266;
        font-weight: bold;
    }

    & button{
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
    }

    & button > i:first-child{
        margin-right: 10px;
    }

    & button > i:last-child{
        margin-left: 10px;
    }

    & button:hover, 
    & .selected{
        color:#006266;
        background-color: white;
    }
`
export default function BasePagination({page, totalPages, selectPage}) {
    return(
    <PagingContainer>
        <div className="info"> 
            Page <span>{page}</span> of <span>{totalPages}</span>
        </div>
        <div>
            {(page > 1) ? <button type="button" onClick={() => selectPage(1)}>
                <i className="fas fa-angle-double-left"></i>
                <span>First</span>
            </button> : undefined}
            {(page - 1 >= 1) ? <button type="button" onClick={() => selectPage(page - 1)}>
                {page - 1}
            </button> : undefined}
            <button className="selected" type="button" onClick={() => selectPage(page)}>
                {page}
            </button>
            {(page + 1 <= totalPages) ? <button type="button" onClick={() => selectPage(page + 1)}>
                {page + 1}
            </button> : undefined}
            {(page < totalPages) ? <button type="button" onClick={() => selectPage(totalPages)}>
                <span>Last</span>
                <i className="fas fa-angle-double-right"></i>
            </button> : undefined}
        </div>
    </PagingContainer>
    )
}