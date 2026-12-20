import dotenv from 'dotenv';
dotenv.config();
function requireEnv(variableName) {
    if (!process.env[variableName]) {
        throw new Error(`Missing environment variable: ${variableName}`);
    }
    return process.env[variableName];
}
const ENV = {
    MONGO_URI: requireEnv('MONGO_URI'),
};
export default ENV;
