import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import HackerRoom from "../components/HackerRoom.jsx";
import {Suspense} from "react";
import CanvasLoader from "../components/CanvasLoader.jsx";
//import {Leva, useControls} from "leva";
import {useMediaQuery} from "react-responsive";
import {calculateSizes} from "../constants/index.js";
import Target from "../components/Target.jsx";
import ReactLogo from "../components/ReactLogo.jsx";
import Cube from "../components/Cube.jsx";
import Rings from "../components/Rings.jsx";
import HeroCamera from "../components/HeroCamera.jsx";
import Button from "../components/button.jsx";

const Hero = () => {
 //const  controls = useControls(HackerRoom, { positionX: 0, positionY: 0, positionZ: 0 .... })
    const isSmall = useMediaQuery({query: "(max-width: 440px)"})
    const isMobile = useMediaQuery({query: "(max-width: 768px)"})
    const isTablet = useMediaQuery({query: "(max-width: 1024px) (min-width: 768px)"})

    const sizes = calculateSizes(isSmall, isMobile, isTablet)
    return (
        <section className="min-h-screen w-full flex flex-col relative">
            <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3">
                <p className="sm:text-3xl text-3xl font-medium text-white text-center font-generalsans">
                    Hi, I am Mehul <span className="waving-hand">😄</span>
                </p>
                <p className="hero_tag text-gray-200 text-center font-generalsans">Building Products and Brands</p>
                <div className="w-full h-full absolute inset-0">
                    {/* <Leva />*/}
                    <Canvas className="w-full h-full">
                        <Suspense fallback={ <CanvasLoader />}>{/*lazy loading*/}

                            <group>
                             <Target position={sizes.targetPosition} />
                                <ReactLogo position={sizes.reactLogoPosition} />
                                <Cube position={sizes.cubePosition}/>
                                <Rings position={sizes.ringPosition}/>
                                <HeroCamera isMobile={isMobile}>
                                <HackerRoom
                                    position={sizes.deskPosition}
                                    rotation={[0, -Math.PI, 0]}
                                    scale={sizes.deskScale}
                                />
                                </HeroCamera>
                            </group>
                            <PerspectiveCamera makeDefault position={[0, 0, 20]} />
                            <ambientLight intensity={1} />
                            <directionalLight intensity={0.5} position={[10, 10, 10]} />{/*whatever property wrapped in canvas inherits three.js properties*/}
                        </Suspense>
                    </Canvas>
                </div>
                <div className="absolute bottom-  left-  right-  w-full z-10 c-space">
                    <a href="#About" smooth className="w-fit">
                        <Button name="Let's work together" isBeam containerClass="sm:w-fit w-full sm:min-w-96" />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero