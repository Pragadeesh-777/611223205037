import { Log } from "./logger";

async function main() {

  console.log("Application Started");

  await Log(
    "backend",
    "info",
    "service",
    "Server Started"
  );

  console.log("Application Running");

}

main();