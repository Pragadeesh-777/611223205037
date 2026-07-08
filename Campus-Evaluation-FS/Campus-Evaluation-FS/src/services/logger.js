
import axios from "axios";
export async function Log(stack, level, packageName, message) {
    try {
        await axios.post(
            "http://4.224.186.213/evaluation-service/logs",
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer YOUR_ACCESS_TOKEN`,
                    "Content-Type": "application/json"
                }
            }
        );
        console.log("Log Created");

    } catch (err) {

        console.log(err.response?.data);

    }
}