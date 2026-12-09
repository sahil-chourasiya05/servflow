export const getRatingAverage = (ratingSum = 0, ratingCount = 0): number | null =>
    ratingCount === 0 ? null : Math.round((ratingSum / ratingCount) * 10) / 10