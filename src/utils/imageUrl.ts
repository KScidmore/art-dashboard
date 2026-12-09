/**
 * Builds a Cloudinary image URL for a painting file name, size preset, and crop mode.
 */
function getPaintingImageUrl(
  imageFileName: number | string,
  size: string,
  square: boolean
): string {
  const paddedFile = `${String(imageFileName).padStart(6, "0")}.jpg`
  const folder = square ? "art/paintings/square" : "art/paintings"
  return `https://res.cloudinary.com/funwebdev/image/upload/${size}/${folder}/${paddedFile}`
}

export default getPaintingImageUrl
