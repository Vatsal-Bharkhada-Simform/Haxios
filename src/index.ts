import { Exios } from "./classes/Exios.js";

export const exios = {
    create: (baseUrl: string, timeout: number = 0, headers: object = {}) => new Exios(baseUrl,timeout,headers),
    get: new Exios().get,
};

let req = exios.get(
    "https://api.open-meteo.com/v1/forecast", 
    {
        'latitude': '52.52',
        'longitude': '13.41',
        'hourly': 'temperature_2m' 
    }
);
req.then(res => {
    console.log(res);
});