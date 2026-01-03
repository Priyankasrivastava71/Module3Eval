import { Children } from "react";
import {Navigate} from "react-router-dom";
import {isauth,getRole} from "./auth";

const ProtectedRoute=({Children,role})=>{

    if(!isauth()) return <Navigate to ="/"></Navigate>
    if(role&& getRole()!==role)return<Navigate to="/"></Navigate>
    return Children
}
export default ProtectedRoute;