import { useContext, useState } from "react";

function AdminDashboard(){
const {restaurants, addRestaurant, deleteRestaurant}= useContext(RestaurantContext)
const [filters,setFilters]= useState({})

const [form,setForm]=useState({
   
  "restaurantID": 26,
  "restaurantName": "1135 AD",
  "address": "Jaipur, Amber Fort, Rajasthan",
  "type": "Rajasthani",
  "parkingLot": true,
  "image": "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"

});
const filtered= restaurants.filter((r)=>{
    const s = filters.search?.toLowerCase()||"";
    const matchSearch= 
    r.name.toLowerCase().includes(s)
    const matchType=filters.type?
    r.type===filters.type:true;
    const matchParking=filters.parking !== ""
    ?string(r.parking)===filters.parking:true;
    return matchSearch && matchType && matchParking
});
const handleAdd=()=>{
    if(!form.name ||!form.address|| ! form.image)
        return alert("Form cannot be emapty")
    addRestaurant({
        ...form,
        id:Date.now(),
        parking:form.parking==="true",
    })
    alert("Restaurant added succesfully")
    setForm({
        "name":"",
  "restaurantID": 26,
  "restaurantName": "1135 AD",
  "address": "Jaipur, Amber Fort, Rajasthan",
  "type": "Rajasthani",
  "parkingLot": true,
  "image": "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
})
}
const handleDelete=(id)=>{
    if(window.confirm("Are you sure you want to delete")){
        deleteRestaurant(id)
        alert("Deleleted succesfully")
    }
}
return(
    <>
    <Navbar onFilter={setFilters}/>
    <h2>Add Restaurant</h2>
    <input placeholder="Name" value={form.name} onChange={(e)=> setForm(...form, e.target.value)}/>
        <input placeholder="Address" value={form.address} onChange={(e)=> setForm(...form,  e.target.value)}/>
            <input placeholder="https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg" value={form.image} onChange={(e)=> setForm(...form, e.target.value)}/>
            <button onClick={handleAdd}>Add</button>
            {filtered.map((r)=>(
<RestaurantsCard key={r.id}
restaurant={r} onDelete={handleDelete}/>

            ))}
    
    
    </>
)
}
export default AdminDashboard;