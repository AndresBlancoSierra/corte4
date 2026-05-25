import {Environment, Lightformer} from "@react-three/drei";

const StudioLights = () => {
    return (
        <group name="lights">
            <Environment resolution={256}>
                <group>
                    <Lightformer
                        form="rect"
                        intensity={50}
                        position={[-10, 5, -5]}
                        scale={100}
                        rotation-y={Math.PI / 2}
                        color="#ff6b6b"  // Rojo coral
                    />
                    <Lightformer
                        form="rect"
                        intensity={15}
                        position={[10, 0, 1]}
                        scale={100}
                        rotation-y={Math.PI / 2}
                        color="#ffae00"  // Turquesa
                    />
                </group>
            </Environment>
            <spotLight
                position={[-2, 10, 5]}
                angle={0.15}
                decay={0}
                intensity={Math.PI * 0.3}
                color="#ffd166"  // Amarillo dorado
            />
            <spotLight
                position={[0, -25, 10]}
                angle={0.15}
                decay={0}
                intensity={Math.PI * 0.25}
                color="#06d6a0"  // Verde esmeralda
            />
            <spotLight
                position={[0, 15, 5]}
                angle={0.15}
                decay={0.1}
                intensity={Math.PI * 1.2}
                color="#118ab2"  // Azul oceánico
            />
            <spotLight
                position={[5, 5, 10]}
                angle={0.2}
                decay={0}
                intensity={Math.PI * 0.4}
                color="#9d4edd"  // Púrpura vibrante
            />
            <spotLight
                position={[-5, 5, 10]}
                angle={0.2}
                decay={0}
                intensity={Math.PI * 0.4}
                color="#ff9e00"  // Naranja brillante
            />
            <pointLight
                position={[0, 0, 15]}
                intensity={Math.PI * 0.15}
                color="#ffffff"  // Blanco puro (luz de relleno)
                distance={30}
            />
        </group>
    )
}
export default StudioLights
