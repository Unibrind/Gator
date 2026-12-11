import { CommandsRegistry } from "./CommandsRegistry"
import { CommandHandler } from "./CommandHandler"


export function registerCommand(
    registry: CommandsRegistry,
    cmdName: string,
    handler: CommandHandler
): void {
    registry[cmdName] = handler;
}


export function runCommand(
    registry: CommandsRegistry,
    cmdName: string,
    ...args: string[]
): void {
    const handler = registry[cmdName]
    if (handler === undefined){
        throw new Error("Unknown command: unknown");
    }
    handler(cmdName, ...args);
}