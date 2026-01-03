import { useContext } from "react"
import {RestaurantContext} from  "./RestaurantContext"

const CustomerDashboard=()=>{
    const {restaurants}=useContext(RestaurantContext)
    return(
        <div>
            <h2>Restaurant</h2>

            {restaurants.map((restaurant)=>(
              <restaurantCard  key={restaurant.id}
            restaurant={restaurant}
                onDelete={()=>{}}/>
            ))}
        </div>
    )
}
export default CustomerDashboard;