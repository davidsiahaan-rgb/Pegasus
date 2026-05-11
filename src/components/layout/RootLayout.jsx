import { Outlet } from "react-router-dom";
import TrainPage from "../train/TrainPage";
import NavigationBar from "./NavigationBar"
import styled from "styled-components";

const MainContainer = styled.main`
    width: 90%;
    margin: 20px auto;

`

export default function RootLayout() {
    return(<>
    <NavigationBar></NavigationBar>
    <MainContainer>
        <Outlet></Outlet>
    </MainContainer>

    </>)
}