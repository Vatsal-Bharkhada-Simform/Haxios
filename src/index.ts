import { Haxios } from "./classes/Haxios.js";

export const haxios = {
    create: (baseUrl: string, timeout: number = 0, headers: object = {}) => new Haxios(baseUrl,timeout,headers),
    get: new Haxios().get,
};
