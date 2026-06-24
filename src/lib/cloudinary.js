const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

/**
 * Returns an optimized Cloudinary image URL.
 * @param {string} publicId - The Cloudinary public_id of the image
 * @param {object} options - { width, height }
 */
export function getImageUrl(publicId, { width = 800, height = 500 } = {}) {
  if (!publicId) return ''
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width},h_${height},c_fill/${publicId}`
}

/**
 * Returns a Cloudinary thumbnail URL (square crop).
 * @param {string} publicId
 * @param {number} size - pixel size of the square thumbnail
 */
export function getThumbnailUrl(publicId, size = 200) {
  if (!publicId) return ''
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${size},h_${size},c_fill/${publicId}`
}

/**
 * Opens the Cloudinary upload widget.
 * Calls onSuccess(publicId) for each successfully uploaded image.
 * @param {function} onSuccess
 */
export function openUploadWidget(onSuccess) {
  if (!window.cloudinary) {
    console.error('Cloudinary widget script not loaded.')
    return
  }
  window.cloudinary.openUploadWidget(
    {
      cloudName: CLOUD_NAME,
      uploadPreset: UPLOAD_PRESET,
      sources: ['local', 'camera'],
      multiple: true,
      maxFiles: 10,
      maxFileSize: 5000000,
      resourceType: 'image',
      folder: 'auto-ouest-plus',
      cropping: false,
    },
    (error, result) => {
      if (error) {
        console.error('Cloudinary upload error:', error)
        return
      }
      if (result.event === 'success') {
        onSuccess(result.info.public_id)
      }
    }
  )
}

// Aliases for compatibility across components
export { getImageUrl as getCarImageUrl, openUploadWidget as openCloudinaryWidget }

