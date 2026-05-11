import axios from "axios"
import { getOneScheduleAPI, joinSchedule } from "./schedule-service"

export const getAllBoardingForAPI = async ({page, trainName, departureStation, departureTime, classCode, username}) => {
    const data = await axios.get(`/schedule/boarding/${username}?trainName=${trainName}&departureStation=${departureStation}&departureTime=${departureTime}&classCode=${classCode}&page=${page}`)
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

export const getAllBoardingOnboardAPI = async ({id, page}) => {
    const data = await axios.get(`/passenger/onBoard/${id}?page=${page}`)
        .then(response => {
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

export const getBoardingDetailAPI = async (id) => {
    const data = await axios.get(`/passenger/onBoard/${id}`)
        .then(response => {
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

export const getBoardingTitleAPI = async (id) => {
    const schedule = await getOneScheduleAPI(id)
    const detail = await joinSchedule(schedule)
    return detail
}

export const assignBoardingPassengerAPI = async ({id, user}) => { 
    const data = await axios.post(`/board?scheduleId=${id}&username=${user}`)
        .then(response => response.data).catch(error => {
            const {status, data} = error.response
            return Promise.reject({
                status,
                message: data?.errorMessage
            })
        })

    return data
}

export const removeBoardingPassengerAPI = async ({id, user}) => {
    const data = await axios.delete(`/board?scheduleId=${id}&username=${user}`)
        .then(response => response.data).catch(error => {
            const {status, data} = error.response
            return Promise.reject({
                status,
                message: data?.errorMessage
            })
        })

    return data   
}