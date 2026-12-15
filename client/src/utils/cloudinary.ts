export const getResizedPhotoUrl = (url: string, width: number): string =>
    url.includes('/upload/') ? url.replace('/upload/', `/upload/w_${width},c_limit/`) : url