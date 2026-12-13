import multer from 'multer'
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE_BYTES } from '@/constants/upload.js'
import { ApiError } from '@/utils/ApiError.js'

const upload = multer({
    dest: 'uploads/',
    limits: {
        fileSize: MAX_UPLOAD_SIZE_BYTES,
        files: 1,
    },
    fileFilter: (_req, file, cb) => {
        if ((ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.mimetype)) {
            cb(null, true)
        } else {
            cb(ApiError.badRequest('Only JPG, PNG or WebP images are allowed'))
        }
    },
})

export const uploadServiceRequestPhoto = upload.single('photo')