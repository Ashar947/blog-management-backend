import { RolesTypeEnum } from "src/modules/user/entities/user.entity";
import { Request } from "express";



export interface UserRequest extends Request {
    user: UserInterface;
}


export interface UserInterface {
    _id: string;
    name: string;
    email: string;
    password: string;
    role: RolesTypeEnum;
}