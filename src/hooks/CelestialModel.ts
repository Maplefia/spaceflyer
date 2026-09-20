import { BaseModel } from "./BaseModel"

export interface CelestialModelState {
    Sun: boolean,
    Mercury: boolean,
    Venus: boolean,
    Earth: boolean,
    Moon: boolean,
    Mars: boolean,
    Jupiter: boolean,
    Saturn: boolean,
    Uranus: boolean,
    Neptune: boolean,
    SaturnRings: boolean,
}

export class CelestialModel extends BaseModel<CelestialModelState> {
    private static instance: CelestialModel | null = null;

    private constructor() {
        super({
            Sun: true,
            Mercury: false,
            Venus: false,
            Earth: false,
            Moon: false,
            Mars: false,
            Jupiter: false,
            Saturn: false,
            Uranus: false,
            Neptune: false,
            SaturnRings: false

        })
    }

    public static getInstance(): CelestialModel {
        if(!CelestialModel.instance) {
            CelestialModel.instance = new CelestialModel()
        }
        return CelestialModel.instance
    }

    public setBodyModel(body: keyof CelestialModelState) {
        const currentState = this.getState()
        console.log("Set " +  body + "to true" )

        this.setState({...currentState, [body]: true})
    }
    
}

export default CelestialModel.getInstance()
