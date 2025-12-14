import axios from "axios"

export const requestWorkFlow=async(action:string)=>{

    try {
        const res=await axios.post("/api/approve/request", {action})
    } catch (error) {
        console.log("failed to process the  at approver/request", error)
    }
}



export const approve=async()=>{
    try {
        const res=await axios.get("/api/approve/request")
    } catch (error) {
        console.log("failed to process the  at approver/request", error)
    }
}