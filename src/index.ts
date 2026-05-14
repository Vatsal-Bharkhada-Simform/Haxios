import { Exios } from "./classes/Exios.js";

const exios = {
    create: (baseUrl: string, timeout: number = 0, headers: object = {}) => new Exios(baseUrl,timeout,headers),
    get: new Exios().get,
};

export default exios;