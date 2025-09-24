import { Route, Routes } from "react-router-dom"
import SearchBookPage from "../pages/search-book-page/SearchBookPage"
import AddVehiclePage from "../pages/add-vehicle-page/AddVehiclePage"
import MyBookingsPage from "../pages/my-booking-page/MyBookingPage"

export const AppRoute = () => {
    return (
        <Routes>
          <Route path="/" element={<SearchBookPage />} />
          <Route path="/add-vehicle" element={<AddVehiclePage />} />
          <Route path="/my-bookings" element= {<MyBookingsPage/>}/>
        </Routes>
    )
}