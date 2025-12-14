import { NonRetriableError, step } from "inngest";
import { inngest } from "../client";


export const simpleGreating=inngest.createFunction(
    {
        id:"simple-greeter"
    },{
        event:"greet/user"
    },
    async ({event, step})=>{
     const result= await step.run("say-hello", async()=>{
       return `Hello, ${event.data.name}`
     })

     return result
    }
)

export const dataProcess=inngest.createFunction(
    {
        id:"data-processor"
    },
    {
        event:"process/data"
    },
    async({event, step})=>{
     

        // step 1
     const rowData=await step.run("fetch-data", async()=>{
    console.log("fetching data...")
      await new Promise(resolve=> setTimeout(resolve, 1000))
      return{ users:["cali", "naciima","c/qafaar"]}
     })

    
    //   step 2
    const transFormData=await step.run("transFormData-data",async()=>{
         console.log("transforming data...")
        await new Promise(resolve=> setTimeout(resolve, 500))
         return rowData.users.map(user=>user.toUpperCase())
    })

    // step 3
     const savingData=await step.run("saving-data", async()=>{
        console.log("saving.. data")

        await new Promise(resolve=> setTimeout(resolve, 500))
        console.log("saved the users data")
     })


     return transFormData
    }
)

// it will wait until it is verified 
export const approvelWorkflow=inngest.createFunction(
    {
        id:"approval-workflow"
    },

    {
        event:"workflow/start"
    },
    async({event, step})=>{
     const {requestId, action}=event.data

    //  process the request
     const processed=await step.run("process-request", async()=>{
        console.log(`Processing request: ${action}`)
        return {requestId, action, status:"pending_approvel"}
     })

    //  step 2 approval/rejection
     const approval =await step.waitForEvent("wait-for-approval", {
        event:"workfloe/approve",
        timeout:"40s",
        match:"data.requestId"
     })

     if(!approval){
        return {
            requestId,
            action,
            status:"timed_out",
            message:"approval time out"
        }
     }



     const result= await step.run("update-request-status",async()=>{
        console.log(`updating request status: ${approval.data.status}`)
        return {
            requestId,
            status:approval.data.status,
            message:"Request approved"
        }
     })

     return result

    }
    
)


// retry handling
export const apiFetch=inngest.createFunction(
    {id:"api-fetcher", retries:2},
    {event:"api/fetch"},
    async({event, step})=>{
        const {url,deleyTime}=event.data
       
        await step.sleep("wait-for-reminder", `${deleyTime}s`)
        if(Math.random() > 0.3){
            throw new NonRetriableError("API temporarily unavailable")
        }

        return{ url, data:"success"}
    }
)


// reminder
export const reminder=inngest.createFunction(
    {id:"reminder"},
    {event:'reminder/schedule'},
    async({event, step})=>{
       const {delayMinute}=event.data

    //    wait for the specified delay
    await step.sleep("waite-for-reminder", `${delayMinute}m`)

    // send the reminder
    const sent =await step.run("send-reminder", async()=>{
         console.log("reminding the user")
         return{
            message:"Your reminder is now",
            sentAt:new Date().toISOString(),
            originalDelay:delayMinute
         }
    }) 

    return sent
    }
)

// cron jobs
export const daylyReport=inngest.createFunction(
    {id:"dayly-report"},
    {cron:"*/1 * * * *",timezone:"Africa/mogadishu" },
    async({step})=>{
        const report =await step.run("generate-report", async()=>{
            console.log("generating report....")
            return {report:"Daily report generated"}
        })

        return report
    }
)


// quoting and concurrency
export const batchProccessor=inngest.createFunction(
    {id:"batch-processor", concurrency:2},
    {event:"batch/process"},
    async({event, step})=>{
      const {items}=event.data

      const results=await Promise.all(
        items.map((item:string, index:number)=>(
            step.run("process-item", async()=>{
                console.log(`proccessing item ${index}`)
                await new Promise(resol=> setTimeout(resol, 10000))
                return {item, status:"processed", processedTime:new Date().toISOString()}
            })
        )
        )
      )

      return results
    }
)


