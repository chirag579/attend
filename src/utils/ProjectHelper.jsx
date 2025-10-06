import axios from "axios";

export const getEmployees = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/Project",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
console.log(response);
    if (response.data.success) {
      return response.data.employees; 
     
    } else {
      return []; 
    }
  } catch (error) {
    console.error("Error fetching employees:", error);
    return []; 
  }
};
