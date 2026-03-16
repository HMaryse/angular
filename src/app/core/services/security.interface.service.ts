import { UserLoginRequest, UserLoginResponse } from "../models/user.model";

export interface ISecurityService{
    login(userLoginRequest:UserLoginRequest):  UserLoginResponse | null 
    logout():void
}