import { setUser } from "./config"
import { readConfig } from "./config"

function main() {
  setUser("Mebarek")
  console.log(readConfig());
}

main();