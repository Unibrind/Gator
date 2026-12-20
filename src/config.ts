import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

type Config = {
    dbUrl: string;
    currentUserName: string;
}


export function getConfigFilePath(): string {
    const homePath = os.homedir();
    const fullPath = path.join(homePath, ".gatorconfig.json");
    return fullPath
}


export function validateConfig(rawConfig: any): Config {
    if (typeof rawConfig.db_url !== "string") {
        throw new Error("Invalid config");
    }

    if (
        rawConfig.current_user_name !== undefined &&
        typeof rawConfig.current_user_name !== "string"
    ) {
        throw new Error("Invalid config");
    }

    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name ?? ""
    };
}


export function readConfig(): Config {
    const configPath = getConfigFilePath();
    const jsonText = fs.readFileSync(configPath, "utf-8");
    const jsonToJS = JSON.parse(jsonText);
    const validObj = validateConfig(jsonToJS);
    return validObj;
}


export function writeConfig(cfg: Config): void {
    const configPath = getConfigFilePath();
    const jsToJson = JSON.stringify({
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName
    });
    fs.writeFileSync(configPath, jsToJson);
}


export function setUser(current_user_name: string): void {
    const Obj = readConfig();
    Obj.currentUserName = current_user_name
    writeConfig(Obj)
};

