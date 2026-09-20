import { Vector3 } from "three";
import { BaseModel } from "./BaseModel";
import { type CelestialModelState } from "./CelestialModel";

export interface ShipStateType {
    Position: Vector3,
    Velocity: number,
    Target: keyof CelestialModelState | null
}

export class ShipStats extends BaseModel<ShipStateType> {
    private static instance: ShipStats | null  = null;

    private constructor() {
        super({
            Position: new Vector3(0,800,0),
            Velocity: 0,
            Target: null
        })
    }

    public static getInstance() {
        if(!ShipStats.instance) {
            ShipStats.instance = new ShipStats()
        }
        return ShipStats.instance
    }

    public setVelocity(vel: ShipStateType["Velocity"]) {
        const currentState = this.getState()
        this.setState({...currentState, Velocity: vel})
    }

    public setPosition(pos: ShipStateType["Position"]) {
        const currentState = this.getState()
        this.setState({...currentState, Position: pos})
    }

    
}

export default ShipStats.getInstance()