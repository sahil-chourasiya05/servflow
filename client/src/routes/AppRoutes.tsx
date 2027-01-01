import { Route, Routes } from 'react-router-dom'
import { PrivateRoute, ClientRoute, ProviderRoute, PublicRoute } from '@/routes'
import { AuthLayout, ProviderLayout, ClientLayout } from '@/layouts'
import { ForgotPassword, Login, ResetPassword, Signup, VerifyEmail } from '@/pages/auth'
import { ClientHome, CreateRequest, WaitingBids, ClientOrders, MyRequests, ClientProfile, Subscription } from '@/pages/client'
import { MyBids, ProviderHome, ProviderOrders, ProviderProfile, Earnings } from '@/pages/provider'
import { NotFound } from '@/pages/notfound/NotFound'
import { Landing } from '@/pages/landing/Landing'
import { PublicLayout } from '@/layouts/PublicLayout'
import { About } from '@/pages/info/About'
import { Terms } from '@/pages/info/Terms'
import { Privacy } from '@/pages/info/Privacy'
import { ABOUT_PATH, PRIVACY_PATH, TERMS_PATH } from '@/constants/routes'

export function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Landing />} />

            <Route element={<PublicLayout />}>
                <Route path={ABOUT_PATH} element={<About />} />
                <Route path={TERMS_PATH} element={<Terms />} />
                <Route path={PRIVACY_PATH} element={<Privacy />} />
                <Route path='*' element={<NotFound />} />
            </Route>

            <Route element={<PublicRoute />}>
                <Route element={<AuthLayout />}>
                    <Route path='/login' element={<Login />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/verify-email' element={<VerifyEmail />} />
                    <Route path='/forgot-password' element={<ForgotPassword />} />
                    <Route path='/reset-password' element={<ResetPassword />} />
                </Route>
            </Route>

            <Route element={<PrivateRoute />}>
                <Route element={<ClientRoute />}>
                    <Route path='/client' element={<ClientLayout />}>
                        <Route index element={<ClientHome />} />
                        <Route path='create-request' element={<CreateRequest />} />
                        <Route path='requests/:requestId' element={<WaitingBids />} />
                        <Route path='orders' element={<ClientOrders />} />
                        <Route path='requests' element={<MyRequests />} />
                        <Route path='subscription' element={<Subscription />} />
                        <Route path='profile' element={<ClientProfile />} />
                    </Route>
                </Route>

                <Route element={<ProviderRoute />}>
                    <Route path='/provider' element={<ProviderLayout />}>
                        <Route index element={<ProviderHome />} />
                        <Route path='orders' element={<ProviderOrders />} />
                        <Route path='bids' element={<MyBids />} />
                        <Route path='earnings' element={<Earnings />} />
                        <Route path='profile' element={<ProviderProfile />} />
                    </Route>
                </Route>
            </Route>
        </Routes>
    )
}