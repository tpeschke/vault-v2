import { lazy, Suspense, type ReactNode } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loading from "../components/loading/Loading";
import LoadingIndicator from "../components/loading/components/LoadingIndicator";
import Home from "../pages/home/Home";

const V1View = lazy(() => import("../pages/v1/V1View"));
const V2View = lazy(() => import("../pages/v2/V2View"));
const SafehouseView = lazy(() => import("../pages/safehouse/SafehouseView"));
const ClanView = lazy(() => import("../pages/clan/ClanView"));

interface Props {
    pathname: string
}

function LazyRoute({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<LoadingIndicator stylings="" secondary={false} />}>
            {children}
        </Suspense>
    )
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
                <LazyRoute>
                    <Loading>
                        <V1View pathname={pathname} />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="v/blank" element={
                <LazyRoute>
                    <Loading>
                        <V2View pathname={pathname} blank />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="v/:characterID" element={
                <LazyRoute>
                    <Loading>
                        <V2View pathname={pathname} />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="s/blank" element={
                <LazyRoute>
                    <Loading>
                        <SafehouseView pathname={pathname} blank />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="s/:safehouseID" element={
                <LazyRoute>
                    <Loading>
                        <SafehouseView pathname={pathname} />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="c/blank" element={
                <LazyRoute>
                    <Loading>
                        <ClanView pathname={pathname} blank />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="c/:clanID" element={
                <LazyRoute>
                    <Loading>
                        <ClanView pathname={pathname} />
                    </Loading>
                </LazyRoute>
            } />
            <Route path="*" element={<Navigate to='/' replace />} />
        </Routes>
    )
}
