import { createBrowserRouter } from "react-router-dom";
import App from "./src/App";
import PropertyDetail from './src/pages/PropertyDetail'
import Properties from './src/pages/Properties'
import Login from './src/auth/Login'
import Register from './src/auth/Register'
import Create from './src/pages/PropertyCreate'

export default createBrowserRouter([{   
    path: "/",
    Component: App,
    children: [
        {path: "properties", Component: Properties},
        {path: "login", Component: Login},
        {path: "register", Component: Register},
        {path: "/properties/create", Component: Create},
        {path: "properties/:id", Component: PropertyDetail},

    ]


}]);