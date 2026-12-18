import { CommandsRegistry } from "./CommandsRegistry"
import { CommandHandler } from "./CommandHandler"



export function registerCommand(
    registry: CommandsRegistry,
    cmdName: string,
    handler: CommandHandler
): void {
    registry[cmdName] = handler;
}


export async function runCommand(
    registry: CommandsRegistry,
    cmdName: string,
    ...args: string[]
): Promise<void> {
    const handler = registry[cmdName]
    if (handler === undefined){
        throw new Error(`Unknown command: ${cmdName}`);
    }
    await handler(cmdName, ...args);
}