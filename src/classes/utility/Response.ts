import type { Status } from "../../types/responseTypes.js";

export class Response{
    protected data: object;
    protected status: number;
    protected statusText: string;
    protected headers: object;
    protected config: object;
    protected request: object;
    constructor(data: object, status: number, headers: object, config: object, request: object){
        this.data = data;
        this.status = status;
        this.statusText = "OK";
        this.headers = headers;
        this.config = config;
        this.request = request;
    }
}