import axios from "axios"

export const getAllPassengersAPI = async ({page, firstName, lastName}) => {
    const data = await axios.get(`/passenger?firstName=${firstName}&lastName=${lastName}&page=${page}`)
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

export const getOnePassengerAPI = async (username) => {
    const data = await axios.get(`/passenger/one/${username}`).then(response => {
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

export const insertPassengerAPI = async(payload) => {
    const data = await axios.post('/passenger', payload).then(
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

export const updatePassengerAPI = async(payload) => {
    const data = await axios.put('/passenger', payload).then(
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

export const deletePassengerAPI = async (username) => {
    const data = await axios.delete(`/passenger/${username}`).then(response => {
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