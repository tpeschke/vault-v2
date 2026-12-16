import { Routes, Route, Navigate } from "react-router-dom";
import Loading from "../components/loading/Loading";
import Home from "../pages/home/Home";
import V1View from "../pages/v1/V1View";
import V2View from "../pages/v2/V2View";
import SafehouseView from "../pages/safehouse/SafehouseView";
import ClanView from "../pages/clan/ClanView";

interface Props {
    pathname: string
}

export default function AllRoutes({ pathname }: Props) {
    return (
        <Routes>
            <Route index element={
                <Loading>
                    <Home pathname={pathname} />
                </Loading>
            } />
            <Route path="view/:characterID" element={
                <Loading>
                    <V1View pathname={pathname} />
                </Loading>
            } />
            <Route path="v/blank" element={
                <Loading>
                    <V2View pathname={pathname} blank />
                </Loading>
            } />
            <Route path="v/:characterID" element={
                <Loading>
                    <V2View pathname={pathname} />
                </Loading>
            } />
            <Route path="s/blank" element={
                <Loading>
                    <SafehouseView pathname={pathname} blank />
                </Loading>
            } />
            <Route path="s/:safehouseID" element={
                <Loading>
                    <SafehouseView pathname={pathname} />
                </Loading>
            } />
            <Route path="c/blank" element={
                <Loading>
                    <ClanView pathname={pathname} blank />
                </Loading>
            } />
            <Route path="c/:clanID" element={
                <Loading>
                    <ClanView pathname={pathname} />
                </Loading>
            } />
            <Route path="*" element={<Navigate to='/' replace />} />
        </Routes>
    )
}