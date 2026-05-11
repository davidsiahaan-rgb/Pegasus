import axios from "axios";
import Swal from "sweetalert2";
import {swalPending} from "../hooks/swal-option"

export default function configAxios() {
    axios.defaults.baseURL = 'http://localhost:7060/api'

    const isOk = status => status >= 200 && status <= 299
    const isRedirect = status => status >= 300 && status <= 399
    const isValidated = status => status === 422
    const isConflict = status => status === 409

    axios.defaults.validateStatus = status => {
        return isOk(status) || isRedirect(status) || isValidated(status) || isConflict(status)
    }

    axios.interceptors.request.use((request) => {
        Swal.fire(swalPending())
        return request        
    })
}