import type { MethodType } from "../types/baseTypes.js";
import { Base } from "./Base.js";
import { ExiosError } from "./utility/exiosError.js";
import { Response } from "./utility/exiosResponse.js";

export class Exios extends Base{

    constructor(baseURL: string = "", timeout: number = 0, headers: HeadersInit = {}){
        super(baseURL, timeout, headers);

        this.get = this.get.bind(this);
        this.post = this.post.bind(this);
        this.put = this.put.bind(this);
    }

    override constructUrl(url: string, params?: Record<string, string> | undefined): string {
        return super.constructUrl(url, params);
    }

    override constructRequest(url: string, type: MethodType, params?: Record<string, string>, body?: Record<string, string>){
        return super.constructRequest(url, type, params, body);
    }
    
    async get(url: string, params?: Record<string,string> | undefined): Promise<Response | ExiosError>{

        try{
            let req: globalThis.Response = await fetch(this.constructRequest(url, "GET", params));
            return await this.handleResponse(req);
        } catch(err) {
            console.log(err);
            return new ExiosError(400, "Error while calling API");
        }

    }
    
    async post(url: string, body?: Record<string, string>): Promise<Response>{
        
        let req: globalThis.Response = await fetch(this.constructRequest(url, "POST", {}, body));

        return await this.handleResponse(req);
    }
    
    async put(url: string, params?: Record<string,string> | undefined, body?: Record<string, string>): Promise<Response>{

        let req: globalThis.Response = await fetch(this.constructRequest(url, "PUT", params, body));

        return await this.handleResponse(req);
    }
}
