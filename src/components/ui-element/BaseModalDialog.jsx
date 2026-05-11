import styled from "styled-components"
import BaseButton from "../ui-element/BaseButton";


const BaseModal = styled.div`
    display: flex;
    position: fixed;
    top:0;
    left:0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    justify-content:center;
    align-items: center;
`
const BaseDialog = styled.div`
    display: block;
    background-color: white;
    padding:15px;
    min-width: 300px;
    border-radius: 6px;

    & .header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }

    & .header > h3{
        margin:0;
        color:#006266;
    }

    & .header > button{
        background-color: #c0392b;
        color:white;
        border:none;
        cursor:pointer;
        display: inline-flex;
        width: 24px;
        height: 24px;
        border-radius:50%;
        justify-content: center;
        align-items: center;
    }

    & p{
        color:#006266;
        font-size: 16px;
    }

    .form-button{
        text-align: right;
    }
`
export default function BaseModalDialog({title, closeEvent, form, children}){
    return(
        <BaseModal>
            <BaseDialog>
                <div className="header">
                    <h3>{title}</h3>
                    <button type="button" onClick={closeEvent}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                {children}
                <div className="form-button">
                    <BaseButton type="submit" form={form}>Save</BaseButton>
                    <BaseButton onClick={closeEvent}>Cancel</BaseButton>
                </div>
            </BaseDialog>
        </BaseModal>
    )
}