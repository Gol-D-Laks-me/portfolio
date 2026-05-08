import { Suspense, useEffect, useState } from "react";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, PresentationControls, Stage, useGLTF } from '@react-three/drei';
import CanvasLoader from "../Loader";
import { shadow } from "three/tsl";


// const Computers = (props) => {
//     const { scene } = useGLTF('./vlsiChip.glb');
//     return <primitive object={scene} {...props} />
// }

// const ComputersCanvas = () => {
//     return (
//         <Canvas dpr={[1, 2]} camera={{ fov: 45 }} style={{ position: "absolute" }}>
//             <Suspense fallback={<CanvasLoader />}>
//                 <ambientLight intensity={1.2} />
//                 <pointLight intensity={1} position={[10, 10, 10]} />

//                 <PresentationControls speed={1.5} global polar={[-0.1, Math.PI / 4]}>
//                     <Stage environment={null}>
//                         <Computers scale={0.1} />
//                     </Stage>
//                 </PresentationControls>
//             </Suspense>
//             <Preload all />
//         </Canvas>

//     )
// }


const Computers = ({isMobile}) => {
    const computer = useGLTF('./desktop_pc/scene.gltf');
    return (
        <mesh>
            <hemisphereLight intensity={0.15} groundColor="black" />
            <pointLight intensity={10} />
            <spotLight position={[-20, 50, 10]}
            angle={0.12}
            penumbra={1}
            intensity={1}
            castShadow
            shadow-mapSize={1024}/>
            <primitive
                object={computer.scene}
                scale={isMobile ? 0.7:0.75}
                position={isMobile ? [0, -3, -2.2]:[0, -3.25, -1.5]}
                rotation={[-0.01, -0.2, -0.1]}
            />
        </mesh>
    )
}

const ComputersCanvas = () => {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() =>{
        const mediaQuery = window.matchMedia('(max-width: 500px)');

        setIsMobile(mediaQuery.matches);

        const handleMediaQueryChange = (event) => {
            setIsMobile(event.matches);
        }

        mediaQuery.addEventListener('change', handleMediaQueryChange);

        return () => { mediaQuery.removeEventListener('change', handleMediaQueryChange);}  //runs when the component unmounts like cleanup like ngOnDestroy
    }, [])

    return (
        <Canvas frameloop="demand" shadows camera={{ position: [20, 3, 5], fov: 25 }} gl={{ preserveDrawingBuffer: true }}>
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
                <Computers isMobile={isMobile}/>
            </Suspense>
            <Preload all />
        </Canvas>
    )
}

export default ComputersCanvas;