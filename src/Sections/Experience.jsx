import {Canvas} from "@react-three/fiber";
import {workExperiences} from "../constants/index.js";
import {Suspense, useState} from "react";
import Developer from "../components/Developer.jsx";
import CanvasLoader from "../components/CanvasLoader.jsx";
import {OrbitControls} from "@react-three/drei";

const Experience = () => {

    const [animationName, setAnimationName] =useState('idle')
    return (
        <section className="c-space my-20">
            <div className="w-full text-white-600">
                <h3 className="head-text">My Work Experience</h3>
                <div className="work-container">
                    <div className="work-canvas">
                        <Canvas>
                            <ambientLight intensity={7} />
                            <spotLight position={[10, 10, 10]} />
                            <directionalLight position={[10,10,10]} intensity={1} />
                            <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />
                            <Suspense fallback={<CanvasLoader />} >

                            </Suspense>
                        </Canvas>
                    </div>
                    <div className="work-content">
                        <div className="sm:py-10 py-5 sm:px-5 px-2.5">
                            {workExperiences.map(({id,
                                                      name,
                                                      pos,
                                                      icon,
                                                      duration,
                                                      title,
                            //                          animation
                            }) => (//since we have id no need to take index as key
                                <div key={id} className="work-content_container group"
                                     onClick={() => setAnimationName(animation.toLowerCase())}
                                     onPointerOver={() => setAnimationName(animation.toLowerCase())}
                                     onPointerOut={() => setAnimationName('idle')}
                                    >

                                    <div className="flex flex-col h-full justify-start items-start py-2">
                                        <div className="work-content_logo">
                                            <img src={icon} alt="logo" className="h-full w-full" />
                                        </div>
                                        < div className="work-content_bar" />
                                    </div>
                                    <div className="sm:p-5 px-2.5 py-5">
                                        <p className="font-bold text-white-800">{name}</p>
                                        <p className="text-sm mb-5">{pos} -- {duration}</p>
                                        <p className="group-hover:text-white transition ease-in-out duration-500">{title}</p>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Experience
// group used to add hover effect see below v.imp//