import dotenv from "dotenv"

dotenv.config();

interface EnvConfig{
    NODE_ENV:string;
    PORT:string;
   DATABASE_URL:string;
   BETTER_AUTH_URL:string;
   BETTER_AUTH_SECRET:string;
}


const loadEnvVariables = (): EnvConfig => {
    const requiredEnvVariable = [
        'NODE_ENV',
        'PORT',
        'DATABASE_URL',
        'BETTER_AUTH_URL',
        'BETTER_AUTH_SECRET',        
    ]
    requiredEnvVariable.forEach((variable)=>{
        if(!process.env[variable]){
            throw new Error (`Environment variables $(variable) is required but not set`)
        }
    })
  return {
    NODE_ENV: process.env.NODE_ENV || "",
    PORT: process.env.PORT || "",
    DATABASE_URL: process.env.DATABASE_URL || "",
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || "",
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || "",
  };
}

export const envVars = loadEnvVariables();