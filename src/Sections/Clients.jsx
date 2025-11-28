import React from 'react'
import {clientReviews} from "../constants/index.js";

const Clients = () => {
    return (
        <section className="c-space my-20">
            <h3 className="head-text">Hear from My Clients</h3>

            <div className="client-container">
                {clientReviews.map(({id, name, review, img, position}) => (
                    <div key={id} className="client-review">
                        <p className="text-white-600 font-light"> {review}</p>
                        <div className="flex  lg:flex-row flex-col justify-between items-start gap-5 mt-7">
                            <div className="flex gap-3">
                                <img src={img} className="w-12 h-12 rounded-full" alt={name} />
                                <div className="flex flex-col">
                                    <p className="text-white-800 font-semibold ">{name}</p>
                                    <p className="text-white-500 font-light md:text-base text-sm">{position}</p>
                                </div>
                            </div>

                            <div className="flex self-end items-center gap-2">
                                {Array.from({length:5}).map((_,index) => (//Array.from()->creates array and we pass array like object as an argument
                                    //create 5 star images using map
                                    <img key = {index} src="/assets/star.png" className="w-5 h-5" alt="star"/>//key attr used to track track changes in elements
                                ))}

                            </div>
                        </div>
                    </div>
            ))}
            </div>
        </section>
    )
}
export default Clients
