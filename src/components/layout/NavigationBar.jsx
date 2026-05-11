import styled from "styled-components"
import pegasusLogo from "../../assets/logo.png"
import BaseCard from "../ui-element/BaseCard"
import BaseButton from "../ui-element/BaseButton"
import { NavLink } from "react-router-dom"

const NavWrapper = styled.nav`
    margin: 10px auto;
    width: 90%;
`
const NavContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`

const NavLogo = styled.div`
    color: #006266;
    font-weight: bold;
    font-size: 24px;
    display: flex;
    align-items: center;
    gap: 12px;

    & img{
        height: 40px;
    }
`

export default function NavigationBar() {

    return(<>
    <NavWrapper>
        <BaseCard>
            <NavContainer>
                <NavLogo>
                    <img src={pegasusLogo}></img>
                    <span>PEGASUS</span>
                </NavLogo>
                <div>
                    <BaseButton as={NavLink} to={'/schedules'}>Schedules</BaseButton>
                    <BaseButton as={NavLink} to={'/passengers'}>Passengers</BaseButton>
                    <BaseButton as={NavLink} to={'/trains'}>Trains</BaseButton>
                </div>
            </NavContainer>        
        </BaseCard>
    </NavWrapper>
    </>)
}