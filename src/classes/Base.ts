import type { MethodType } from "../types/baseTypes.js";
import { ExiosError } from "./utility/exiosError.js";
import { Response } from "./utility/exiosResponse.js";

export class Base{
    protected baseURL: string;
    protected timeout: number;
    protected headers: HeadersInit;
    constructor(baseURL: string = "", timeout: number = 0, headers: HeadersInit = {}){
        this.baseURL = baseURL;
        this.timeout = timeout;
        this.headers = new Headers(headers);
    }

    constructUrl(url: string, params?: Record<string,any>) : string{
        if(params){
            const queryString = new URLSearchParams(params).toString();
            url = `${url}?${queryString}`;
        }
        
        if(this.baseURL === ""){
            return url;
        } else {
            return this.baseURL + url;
        }
    }

    constructRequest(url: string, type: MethodType, params?: Record<string, any>, body?: Record<string, any>){
        let requestConfig: RequestInit = {
            method: type,
            headers: this.headers,
        };

        if(type !== "GET"){
            requestConfig.body = JSON.stringify(body) ?? "";
        }
        
        let request = new Request(this.constructUrl(url, params), requestConfig);

        return request;
    }

    async handleResponse(res: globalThis.Response, req: globalThis.Request){
        if(!res.ok){
            throw new ExiosError(res.status, null, res.statusText);
        }

        return new Response(await res.json(), res.status, res.headers, {}, req);
    }
}
