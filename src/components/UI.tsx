import ShipStats from "../hooks/ShipStats"
import { useModel } from "../hooks/useModel"
import styles from "../styles/UI.module.css"

export default function UI() {
    const shipStats = useModel(ShipStats)

    return (
        <div className={styles.base}>
            <div>
                <h2>Position: [{shipStats.Position.toArray().map(v => v.toFixed(2)).join(', ')}]</h2>
                <h2>Current Velocity: {shipStats.Velocity.toFixed(2)}</h2>
                <h3>Target: {} - {}m away</h3>
            </div>
        </div>
    )
}