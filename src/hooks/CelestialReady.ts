import { BaseReady } from "./BaseReady"

export interface CelestialReadyState {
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

export class CelestialReady extends BaseReady<CelestialReadyState> {
    private static instance: CelestialReady | null = null;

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

    public static getInstance(): CelestialReady {
        if(!CelestialReady.instance) {
            CelestialReady.instance = new CelestialReady()
        }
        return CelestialReady.instance
    }

    public setBodyReady(body: keyof CelestialReadyState) {
        const currentState = this.getState()
        console.log("Set " +  body + "to true" )

        this.setState({...currentState, [body]: true})
    }
    
}

export default CelestialReady.getInstance()
