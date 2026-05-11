import axios from "axios"

export const getAllTrainsAPI = async ({page, name}) => {
    const data = await axios.get(`/train?name=${name}&page=${page}`)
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

export const getOneTrainAPI = async (code) => {
    const data = await axios.get(`/train/one/${code}`).then(response => {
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

export const insertTrainAPI = async(payload) => {
    const data = await axios.post('/train', payload).then(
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

export const updateTrainAPI = async(payload) => {
    const data = await axios.put('/train', payload).then(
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

export const deleteTrainAPI = async (code) => {
    const data = await axios.delete(`/train/${code}`).then(response => {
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

export const getOneTrainStationAPI = async (id) => {
    const data = await axios.get(`/trainStation/${id}`).then(response => {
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

export const getOneTrainClassAPI = async (code ) => {
    const data = await axios.get(`/trainClass/${code}`).then(response => {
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

export const getAllTrainClassAPI = async () => {
    const data = await axios.get(`/trainClass`)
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

export const getAllTrainStationAPI = async () => {
    const data = await axios.get(`/trainStation`)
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

export const getAllTrainDropdownAPI = async () => {
    const data = await axios.get(`/train/dropdown`)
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