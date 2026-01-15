import axios from "axios";

export const fetchData = async () => {
    try{
        const res = await axios.get("http://localhost:5000/client");
        console.log("response data", res)
        return res.data;
    }
    catch (error){
        console.error("unable to fetch Data:", error)
        return null;
    }
}

export const addData = async (data) => {
    console.log("data", data);
    if(data.status === "active"){
        data.status = true;
    }
    else{
        data.status = false;
    }
  try {
    const res = await axios.post(
      "http://localhost:5000/add",
      data,
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    return res.data; // { success: true }
  } catch (error) {
    console.error("Unable to add data:", error.response?.data || error.message);
    return null;
  }
};
