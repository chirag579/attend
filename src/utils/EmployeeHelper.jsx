
    const fetchDepartments=async()=>{
      let departments
      setDepLoading(true)
      try{
        const response=await axios.get("http://localhost:5000/api/department",{
          headers:{
            "Authorization":`Bearer ${localStorage.getItem('token')}`
          }
        })

        if(response.data.success){

        }
      }catch(error){
        if(error.response && error.response.data){
        alert(error.response.data.error)
      }

      }
     
    };
    
  fetchDepartments();
    
