import { CommandHandler } from "../CommandHandler"
import { deleteAllUsers } from "../lib/db/queries/users"

export const handlerReset:CommandHandler = async (cmdName, ...args) =>{
    await deleteAllUsers();
    console.log("la base de données a été réinitialisée.");
}