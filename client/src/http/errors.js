export const getErrorMessage = (error) => {
    if (!error.response) {
        return 'Cannot connect to the server. Please try again later.'
    }
    return error.response.data?.message || 'Something went wrong'
}