import { Exios } from "./classes/Exios.js";

const exios = {
    create: (baseUrl: string, timeout: number = 0, headers: HeadersInit = {}) => new Exios(baseUrl,timeout,headers),
    get: new Exios().get,
    post: new Exios().post,
    put: new Exios().put,
    patch: new Exios().patch,
    delete: new Exios().delete,
};

export default exios;
