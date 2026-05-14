import { Base } from "./Base.js";
import { Response } from "./Response.js";

export class Haxios extends Base{
    showParams(){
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
}