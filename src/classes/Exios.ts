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


    // ================ Utility members ===========================================================
    override constructUrl(url: string, params?: Record<string, string>): string {
        return super.constructUrl(url, params);
    }

    override constructRequest(url: string, type: MethodType, params?: Record<string, string>, body?: Record<string, any>){
        return super.constructRequest(url, type, params, body);
    }
    

    // ================= Request methods ========================================================
    async get(url: string, params?: Record<string, any>): Promise<Response>{
        try{
            let req = this.constructRequest(url, "GET", params);
            let res: globalThis.Response = await fetch(req);
            return await this.handleResponse(res, req);
        } catch(err) {
            throw new ExiosError(400, err, "Error while calling API");
        }
    }
    
    async post(url: string, body?: Record<string, any>, params?: Record<string, any>): Promise<Response>{
        try{
            let req = this.constructRequest(url, "POST", params, body);
            let res: globalThis.Response = await fetch(req);
            return await this.handleResponse(res, req);
        } catch(err) {
            throw new ExiosError(400, err, "Error while calling API");
        }
    }
    
    async put(url: string, body?: Record<string, any>, params?: Record<string, any>): Promise<Response>{
        try{
            let req = this.constructRequest(url, "PUT", params, body);
            let res: globalThis.Response = await fetch(req);
            return await this.handleResponse(res, req);
        } catch(err) {
            throw new ExiosError(400, err, "Error while calling API");
        }
    }
    
    async patch(url: string, body?: Record<string, any>, params?: Record<string, any>): Promise<Response>{
        try{
            let req = this.constructRequest(url, "PATCH", params, body);
            let res: globalThis.Response = await fetch(req);
            return await this.handleResponse(res, req);
        } catch(err) {
            throw new ExiosError(400, err, "Error while calling API");
        }
    }

    async delete(url: string, params?: Record<string, any>): Promise<Response>{
        try{
            let req = this.constructRequest(url, "GET", params);
            let res: globalThis.Response = await fetch(req);
            return await this.handleResponse(res, req);
        } catch(err) {
            throw new ExiosError(400, err, "Error while calling API");
        }
    }
}
