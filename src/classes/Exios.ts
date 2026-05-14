import { Base } from "./Base.js";
import { Response } from "./utility/Response.js";

export class Exios extends Base{
    showParams(): void{
        console.log(this.baseURL);
    }

    async get(url: string, params?: Record<string,string> | undefined): Promise<Response>{

        const queryString = new URLSearchParams(params).toString();

        const URL = `${url}?${queryString}`;

        console.log(URL);
        
        let req: globalThis.Response = await fetch(URL);

        if(!req.ok){
            throw new Error(req.statusText);
        }

        return new Response(await req.json(), req.status, req.headers, {}, req);
    }

    async post(url: string, body?: object): Promise<Response>{
        
        let req: globalThis.Response = await fetch(url, {
            method: "POST",
            body: JSON.stringify(body) || ""
        });

        if(!req.ok){
            throw new Error(req.statusText);
        }

        return new Response(await req.json(), req.status, req.headers, {}, req);
    }

    async put(url: string, params?: Record<string,string> | undefined): Promise<Response>{

        const queryString = new URLSearchParams(params).toString();

        const URL = `${url}?${queryString}`;

        console.log(URL);
        
        let req: globalThis.Response = await fetch(URL);

        if(!req.ok){
            throw new Error(req.statusText);
        }

        return new Response(await req.json(), req.status, req.headers, {}, req);
    }
}