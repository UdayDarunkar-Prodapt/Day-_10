const BASE_URL = "http://localhost:3000/bookings"

export async function getBookings()
{
    const response = await fetch(BASE_URL)
    
    if(!response.ok) {
        console.log("Error fetching bookings")
        return []
    }
    
    const bookings = await response.json()
    return bookings
}