// import { Role, User } from "../../../generated/prisma/client";
import { UserStatus } from "../../../generated/prisma/browser";
import { auth } from "../../lib/auth";
// import { prisma } from "../../lib/prisma";

interface IRegisterPatientPayload {
    name: string;
    email: string;
    password: string;
}

const registerPatient = async(payload: IRegisterPatientPayload) => {
    const {name, email, password} = payload;

    const data = await auth.api.signUpEmail({
        body:{
            name,
            email,
            password,
            // role: Role.PATIENT,
            // needPasswordChange: false
        }
    })
    if(!data.user) throw new Error("failed to register user");

    // const patient = await prisma.$transaction(async(tx) => {
    //     await tx.user.update({
    //         where: {
    //             id: data.user.id
    //         },
    //         data: {
    //             role: Role.PATIENT
    //         }
    //     });})
return data;    

}

interface ILoginUserPayload {
    email: string;
    password: string;
}

const loginUser = async(payload: ILoginUserPayload) => {
    const { email, password } = payload;
    const data = await auth.api.signInEmail({
        body: {
            email,
            password
        }
    });
    if(data.user.status === UserStatus.BLOCKED) 
        {throw new Error("User is blocked");}
if(data.user.status === UserStatus.DELETED)
    {throw new Error("User is deleted");}

    return data;
};


export const authService = {
    registerPatient,
    loginUser
}