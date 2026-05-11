import axios from "axios"
import { getOneTrainAPI, getOneTrainClassAPI, getOneTrainStationAPI } from "./train-service"
import { getBoardingDetailAPI } from "./boarding-service"

export const getAllSchedulesAPI = async ({page, trainName, departureStation, departureTime, classCode}) => {
    const data = await axios.get(`/schedule?trainName=${trainName}&departureStation=${departureStation}&departureTime=${departureTime}&classCode=${classCode}&page=${page}`)
        .then(async response => {
            const contents = []
            for (let content of response.data.content) {
                contents.push(await joinSchedule(content))
            }
            
            const schedule = {
                content: contents,
                pageNumber: response.data.pageable.pageNumber,
                totalPages: response.data.totalPages
            }
            
            return schedule

        }).catch(error => {
            const {status, data} = error.response
            return Promise.reject({
                status,
                message: data?.errorMessage
            })
        })
        
    return data
}

export const joinSchedule = async (content) => {
    const trainDetails = await getOneTrainAPI(content.trainCode)    
    const classDetails = await getOneTrainClassAPI(content.trainClassCode)
    const departureDetails = await getOneTrainStationAPI(content.departureStationId)
    const arrivalDetails = await getOneTrainStationAPI(content.arrivalStationId)
    const scheduleDetails = await getBoardingDetailAPI(content.id)

    const contentDetails = {
        id: content.id,
        train: trainDetails.name,
        occupied: scheduleDetails.totalElements,
        max: trainDetails.maxPassengers,
        trainClass: classDetails.name,
        departure: departureDetails.name,
        arrival: arrivalDetails.name,
        departureTime: content.departureTime,
        duration: content.duration,
        cost: content.cost
    }

    return contentDetails
}

export const getOneScheduleAPI = async (id) => {
    const data = await axios.get(`/schedule/one/${id}`).then(response => {
        return response.data
    }).catch(error => {
        const {status, data} = error.response
        return Promise.reject({
            status, 
            message: data?.errorMessage
        })
    })

    return data
}

export const upsertScheduleAPI = async(payload) => {
    const httpMethod = payload.id ? 'put' : 'post'

    const data = await axios[httpMethod]('/schedule', payload).then(
        response => {
            const {status, data} = response
            return {status, data}
        }).catch(error => {
            const {status, data} = error.response
            return Promise.reject({
                status, 
                message: data?.errorMessage
            })
        })

    return data
}

export const deleteScheduleAPI = async (id) => {
    const data = await axios.delete(`/schedule/${id}`).then(response => {
        const {status, data} = response
        return {status, data}
    }).catch(error => {
        const {status, data} = error.response
        return Promise.reject({
            status, 
            message: data?.errorMessage
        })
    })

    return data
}