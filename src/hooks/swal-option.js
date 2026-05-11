import Swal from "sweetalert2"

export function swalError({status, message}) {
    return {
        icon: 'error',
        title: status,
        text: message,
        confirmButtonText: 'OK',
        confirmButtonColor: '#0984e3'
    }
}

export function swalPending () {
    return {
        title: 'Please wait',
        text: 'Processing your request...',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            Swal.showLoading();
        }
    }
}

export const swalSuccessUpdate = ({status, id}) => ({
    icon: 'success',
    title: status,
    text: `New data stored in Id: ${id}`,
    confirmButtonText: 'OK',
    confirmButtonColor: '#0984e3'
});

export const swalDeleteWarning = ({title, object, note}) => ({
    icon: 'warning',
    title,
    text: `Are you sure you want to delete this ${object}? ${note}`,
    showCancelButton: true,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#e74c3c',
    cancelButtonColor: '#0984e3',
    reverseButtons: true
});

export const swalSuccessDelete = ({isHardDelete}) => ({
    icon: 'success',
    title: 'Delete Succeeded',
    text: isHardDelete ? 'Data is permanently removed' : 'Data is removed from the app',
    confirmButtonText: 'OK',
    confirmButtonColor: '#0984e3'
});