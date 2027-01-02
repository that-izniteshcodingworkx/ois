interface cityData{
    cityName:string,
    stateId:string
}

interface updateCityBody {
    cityName:string;
}

export type { cityData, updateCityBody };