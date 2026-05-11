import styled from "styled-components"
 
const InputRow = styled.div`
    margin-bottom: 10px;
    display: flex;
    align-items:flex-start;

    & .input-wrapper {
        display: flex;
        flex-direction: column;
    }

    & label{
        color: #16a085;
        font-weight: bold;
        width: 110px;
        padding-right: 15px;
    }

    & select{
        width: 200px;
        height: 22px;
        border:solid #95a5a6 1px;
        border-radius:4px;
        padding:0 5px;
        min-width: 150px;
        align-self: center;
    }

     & select:focus{
        outline: #16a085 solid 1px;
        border:#16a085 solid 1px;
    }

    & select:disabled{
        background-color: #ced6e0;
        cursor:not-allowed;
    }

    & .validation-message{
        display: none;
        margin-top: 4px;
        color:#e74c3c;
        font-weight: bold;
    }

    & .validation-message > i{
        margin-right: 3px;
        margin-left: 3px;
    }

    .invalid & .validation-message{
        display:inline;
    }

    .invalid & input{
        border: solid 1px #e74c3c;
    }

    .invalid & label{
        color:#e74c3c;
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

export default function BaseInputDropdown({selected, options, placeholder, label, id, validation, ...props}) {
    return(
        <div className={validation ? 'invalid' : ''}>
            <InputRow>
                <label htmlFor={id}>{label}</label>
                <div className="input-wrapper">
                    <select id={id} name={id} {...props}>
                        <option value="" disabled hidden>{placeholder}</option>
                        {loopOptions(options, selected)}
                    </select>
                    <div className="validation-message">
                        <i className="fas fa-exclamation-circle"></i>
                        <span>{validation}</span>
                    </div>
                </div>
            </InputRow>
        </div>
    )
}