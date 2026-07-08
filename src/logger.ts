import axios from "axios";
import * as dotenv from "dotenv";

dotenv.config();

const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

const LOG_URL = "http://4.224.186.213/evaluation-service/logs";

export async function Log(
  stack: string,
  level: string,
  packageName: string,
  message: string
): Promise<void> {

  if (!ACCESS_TOKEN) {
    console.log("ACCESS_TOKEN not found in .env");
    return;
  }

  try {

    const response = await axios.post(
      LOG_URL,
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN.trim()}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    console.log("Log Created Successfully");
    console.log(response.data);

  } catch (error: any) {

    console.log("Failed to create log");

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Response:", error.response.data);
    } else {
      console.log(error.message);
    }

  }

}