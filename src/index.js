 
 export const navLink = [
    "Home",
    "Service",
    "Feature",
    "Product",
    "Testimonial",
    "FAQ",
 ]

export async function fetchData() {
   const res = await fetch("https://api.escuelajs.co/api/v1/products");
   console.log(await res.json())

 }
