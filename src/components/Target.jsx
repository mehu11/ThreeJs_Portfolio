//import React from 'react'
import {useGLTF} from "@react-three/drei";
import {useRef} from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";

const Target = (props) => {

      //  <div>Target</div> We cant render divs(jsx elements) in canvas
        const {scene} = useGLTF('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/target-stand/model.gltf')
        const targetRef = useRef(null)//If we wanna play with the model
    useGSAP(() => {
        gsap.to(targetRef.current.position, {
            y: targetRef.current.position.y + 1,
            duration: 1.5,
            repeat: -1,
            yoyo: true, // up and down effect

        })

    })
    return (
        <mesh {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5} >
            <primitive object={scene} /> {/*a primitive act as both geometry and material*/}
        </mesh>
    )
}
export default Target
