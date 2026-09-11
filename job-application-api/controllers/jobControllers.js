import { jobs } from "../data/data";
import { asyncHandler } from "../middlewares/asyncHandler";
import { getJobs as getJobsService,
         getJobById as getJobByIdService,
         createJob as createJobService,
         updateJob as updateJobService,
         deleteJob as deleteJobService
        } from "../services/jobServices";


export const getJobs =  (req,res) => {

  const { available, company } = req.query

  const result = getJobsService( available, company)


  res.status(200).json({
    success: true,
    data: result
  })
}



export const getJobById = asyncHandler(async (req,res) => {

  const id = Number(req.params.id)


    const job = getJobByIdService(id)


    res.status(200).json({
      success: true,
      data: job
    })
    
  })
  



export const createJob = asyncHandler(async (req, res) => {

  const { company, position, available } = req.body

   
    const jobs = createJobService(company,position,available)

    res.status(201).json({
      success: true,
      data: jobs
    })
  
})





export const updateJob  = asyncHandler(async (req, res) => {

  const id = Number(req.params.id)

  const job = jobs.find(job => job.id === id)

  const { company, position, available} = req.body


    const update_job = updateJobService(id, company, position, available)

    res.status(200).json({
      success: true,
      data: updateJob
    })

})




export const deleteJob = asyncHandler(async (req,res) => {

  const id = Number(req.params.id)

    
    const jobs = deleteJobService(id)

    res.status(200).json({
      success: true,
      data: jobs
    })

})


 

   

  



  /*

  const jobIndex = jobs.findIndex(job => job.id === id)

  if (jobIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Job not found!'
    })
  }


  jobs.splice(jobIndex, 1)



  */
