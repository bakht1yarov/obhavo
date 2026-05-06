import axios from "axios";

const URL = "https://api.openweathermap.org/data/2.5/weather?";
const KEY = "c49182db9b46e7ff9b2fefb21bef954f";

export const FatchWeather = async (query) => {
    const { data } = await axios.get(URL, {
        params: {
            q: query,
            units: "metric",
            APPID: KEY,
        }
    });

    return data;
}