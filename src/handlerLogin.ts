import { setUser } from "./config"
import { CommandHandler } from "./CommandHandler"
import { getUser } from "./lib/db/queries/users"

export const handlerLogin: CommandHandler = async (cmdName, ...args) => {
    if (args.length === 0) {
        throw new Error("A username is required");
    }

    const result = await getUser(args[0]);
    if (result === undefined){
        throw new Error("aucun utilisateur ne correspond")
    }
    setUser(args[0]);
    console.log("L'utilisateur a bien été défini");
};