interface stateData{
    stateName:string,
    stateCode:string,
    countryCode?:string
}

interface updateStateBody {
    stateName?:string,
    stateCode?:string
}

export type { stateData as default, stateData, updateStateBody };