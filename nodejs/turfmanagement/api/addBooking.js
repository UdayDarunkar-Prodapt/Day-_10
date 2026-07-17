export async function addBooking(booking)
{
    const response = await fetch("http://localhost:3000/booking",{
        method : "POST",
        headers:{
            "Content-Type" : "application/json"
        },

        body : JSON.stringify(booking)
    });
    // return await response.json();
    if(!response.ok)
    {
        console.log("Error fetching the api ")
    }

    

}