import { Upload } from 'tus-js-client'
  
// ------------------------------
// Avatar upload via tus-js-client
// ------------------------------
let currentTusUpload = null

export const startFileUpload = (file) => {
  return async (dispatch) => {
    if (!file) return

    const accessToken = localStorage.getItem('accessToken')
    const endpoint = `${process.env.REACT_APP_BE_BASE_URL}/api/v1/files/`

    // Notify start
    dispatch({ type: 'UPLOAD_FILE_START' })

    try {
      const upload = new Upload(file, {
        endpoint,
        chunkSize: 5242880,
        metadata: {
          filename: file.name,
          filetype: file.type
        },
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        onError: (error) => {
          dispatch({ type: 'UPLOAD_FILE_ERROR', error: String(error) })
          currentTusUpload = null
        },
        onProgress: (bytesUploaded, bytesTotal) => {
          const percentage = Number(((bytesUploaded / bytesTotal) * 100).toFixed(2))
          console.log(percentage)
          
          if (percentage < 100) {
            dispatch({ type: 'UPLOAD_FILE_PROGRESS', progress: percentage })
          } else {
            const url = upload.url
            const fileId = url ? url.split('/').pop() : null
            dispatch({ type: 'UPLOAD_FILE_SUCCESS', url, fileId })
          }

        },
        onSuccess: () => {
          const url = upload.url
          const fileId = url ? url.split('/').pop() : null
          dispatch({ type: 'UPLOAD_FILE_SUCCESS', url, fileId })
          currentTusUpload = null
        }
      })

      currentTusUpload = upload
      upload.start()
    } catch (err) {
      dispatch({ type: 'UPLOAD_FILE_ERROR', error: String(err) })
      currentTusUpload = null
    }
  }
}

export const pauseFileUpload = () => {
  return (dispatch) => {
    if (currentTusUpload) {
      currentTusUpload.abort()
      dispatch({ type: 'UPLOAD_FILE_PAUSED' })
    }
  }
}

export const resumeFileUpload = () => {
  return (dispatch) => {
    if (currentTusUpload) {
      currentTusUpload.start()
      dispatch({ type: 'UPLOAD_FILE_RESUMED' })
    }
  }
}