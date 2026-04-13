// services/api.js
export const fetchVehicles = async () => {
  const response = await fetch("https://fakestoreapi.com/products?limit=20");
  
  if (!response.ok) {
    throw new Error("Failed to fetch vehicles");
  }
  
  const data = await response.json();
  
  // Transform to vehicle format
  return data.map((item) => ({
    id: item.id,
    name: item.title,
    price: item.price,
    image: item.image,
    category: item.category,
    rating: Math.floor(Math.random() * 5) + 1,
    year: 2020 + Math.floor(Math.random() * 4),
    mileage: Math.floor(Math.random() * 50000),
  }));
};