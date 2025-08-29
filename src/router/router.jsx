import {createBrowserRouter} from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home'
import Doctors from '../pages/Doctors'
import About from '../pages/About'
import MyProfile from '../pages/MyProfile'
import Appointments from '../pages/Appointments'
import Contact from '../pages/Contact'
import Login from '../pages/Login'
import Register from '../pages/Register'
import MyAppointment from '../pages/MyAppointment'
import FindBySpeciality from '../components/FindBySpeciality'
const router = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
            path:"",
            element:<Home/>
        },
        {
            path:"doctors",
            element:<Doctors/>
        },
        {
             path:"doctors/:speciality",
            element:<Doctors/>
        },
        {
            path:"speciallity",
            element:<FindBySpeciality/>
        },
        {
            path:"about",
            element:<About/>
        },
        {
            path:"my-profile",
            element:<MyProfile/>
        },
        {
            path:"contact",
            element:<Contact/>
        },
        {
            path:"my-appointment",
            element:<MyAppointment/>
        },
        {
            path:"appointments/:docId",
            element:<Appointments/>
        },
        {
            path:"login",
            element:<Login/>
        },
        {
            path:"signup",
            element:<Register/>
        }
    ]
    }
])
export default router;