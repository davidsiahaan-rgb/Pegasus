import styled from "styled-components"
import BaseButton from "../ui-element/BaseButton"
import { Link } from "react-router-dom"
import pegasusLogo from "../../assets/logo.png"
import BaseCard from "../ui-element/BaseCard"

const NotFoundContainer = styled.div`
    display: flex;
    width: 100%;
    height: 100vh;
    justify-content: center;
    align-items: center;

    & h1{
        color: #006266;
        font-size: 20px;
        margin:40px 0 10px 0;
    }

    & p{
        color: #006266;
        font-size: 16px;
        margin: 0 0 40px 0;
    }
`
const NotFoundLogo = styled.div`
    color: #006266;
    font-weight: bold;
    font-size: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;

    & img{
        height: 40px;
    }
`
const NotFoundCard = styled.div`
    box-shadow: rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;
    max-width: 600px;
    text-align: center;
    background-color: white;
    box-sizing: border-box;
    padding: 15px;
    border-radius: 8px;
    margin-top: 15px;
`

export default function PageNotFound() {
    return(
        <NotFoundContainer>
            <NotFoundCard>
                <NotFoundLogo>
                    <img src={pegasusLogo}></img>
                    <span>PEGASUS</span>
                </NotFoundLogo>
                <h1>404 Page Not Found</h1>
                <p>The Page you are looking for doesn't exist or another error occured.</p>
                <BaseButton as={Link} to="/">Go Back To Landing Page</BaseButton>
            </NotFoundCard>
        </NotFoundContainer>
    )
}