import { API_BASE_URL } from "../../api/apiInstance";

export const getImageUrl = (image) => {
  if (!image) {
    return "";
  }

  if (/^(https?:)?\/\//i.test(image) || image.startsWith("data:")) {
    return image;
  }

  return `${API_BASE_URL}${image.startsWith("/") ? image : `/${image}`}`;
};
