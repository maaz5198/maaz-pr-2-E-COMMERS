export const getUploadedFilePath = (file) => {
  if (!file) {
    return "";
  }

  return `/uploads/${file.filename}`;
};
