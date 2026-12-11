import { CommandHandler } from "./CommandHandler";

export type CommandsRegistry = Record<string, CommandHandler>;