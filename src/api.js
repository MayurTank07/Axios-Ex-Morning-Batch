import axios from "axios";

// JSON Server URL
export const EMPLOYEE_API =
    "http://localhost:3000/employee";

// Image Upload Server URL
export const IMAGE_SERVER =
    "http://localhost:3001";

// Upload Employee Image
export const uploadProfilePhoto = async (file) => {

    const formData = new FormData();

    formData.append("profilePhoto", file);

    const response = await axios.post(
        `${IMAGE_SERVER}/upload`,
        formData
    );

    return response.data.profilePhoto;
};

// Generate Image URL
export const getPhotoUrl = (imagePath) => {

    if (!imagePath) {
        return "";
    }

    return `${IMAGE_SERVER}/${imagePath}`;
};