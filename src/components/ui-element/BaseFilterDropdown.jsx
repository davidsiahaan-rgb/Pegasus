import styled from "styled-components"

const SearchWrapper = styled.div`
    margin-bottom: 10px
`

const Searchby = styled.label`
    color: #16a085;
    font-weight: bold;
    min-width: 110px;
    margin-right: 15px;
`

const Searchbox = styled.select`
    width: 250px;
    height: 25px;
    border:solid #95a5a6 1px;
    border-radius:4px;
    padding:0 5px;
    margin-left: 15px;
    min-width: 150px;

    &:focus{
        outline: #16a085 solid 1px;
        border:#16a085 solid 1px;
    }
`

function loopOptions(options, selected){
    const elements = [];
    for (let option of options){
        const {value, text} = option;
        let optionElement = <option key={value} value={value}>{text}</option>
        if(value == selected){
            optionElement = <option key={value} value={value} selected>{text}</option>
        }
        elements.push(optionElement);
    }
    return (
        <>{elements}</>
    );
}

export default function BaseFilterDropdown({label, placeholder, changeEvent, id, options, selected}) {
    return(
    <SearchWrapper>
        <Searchby htmlFor={id}>{label}</Searchby>
        <Searchbox id={id} name={id} autoComplete={id} onChange={changeEvent}>
            <option value="">{placeholder}</option>
            {loopOptions(options, selected)}
        </Searchbox>
    </SearchWrapper>
    )
}