import axios from "axios";

const BASE_URL = "http://20.207.122.201/evaluation-service/notifications";

export const fetchNotifications = async () => {
  try {
    const response = await axios.get(BASE_URL);

    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log(error);

    alert("API Failed");
  }
};
