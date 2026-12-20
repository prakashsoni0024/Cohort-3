import dotenv from 'dotenv';
dotenv.config();


function requireEnv(variableName: string) : string | never {
    if(!process.env[variableName]) {
        throw new Error(`Missing environment variable: ${variableName}`);
    }

    return process.env[variableName];
}

interface Env {
    MONGO_URI: string;
}

const ENV: Env = {
    MONGO_URI: requireEnv('MONGO_URI'),
};

export default ENV;