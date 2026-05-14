import { Response } from "./Response.js";

export class Base{
    protected baseURL: string;
    protected timeout: number;
    protected headers: object;
    constructor(baseURL: string = "", timeout: number = 0, headers: object = {}){
        this.baseURL = baseURL;
        this.timeout = timeout;
        this.headers = headers;
    }
}
