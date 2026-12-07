"use client";

import { forwardRef } from "react";

const Modal = forwardRef(function Modal(props, ref) {
    return (
        <div
            ref={ref}
            className="absolute inset-0 flex items-center justify-center z-20 p-8"
        >
            {/* OUTER TAROT CARD */}
            <div
                className="
                    relative w-[230px] h-[340px]
                    p-[9px]
                    rounded-xl
                    bg-[#f5e6ad]
                    border-2 border-[#dfbd68]
                    shadow-[0_8px_25px_rgba(80,60,20,0.25)]
                    transition-transform duration-300
                    hover:-translate-y-2 hover:rotate-[-2deg]
                "
            >
                {/* INNER CARD */}
                <div className="
                    relative w-full h-full
                    rounded-lg
                    border border-[#dfbd68]
                    overflow-hidden
                    flex flex-col
                    items-center
                    justify-between
                    py-5 px-3
                ">

                    {/* MOVING BLACK BACKGROUND */}
                    <div className="absolute inset-0 z-0 overflow-hidden">

                        <div className="absolute inset-0 bg-neutral-900" />

                        <div
                            className="
                                absolute inset-0 opacity-30
                                bg-[url('/star.svg')]
                                bg-size-[8%]
                                bg-center
                                animate-[pan_60s_linear_infinite]
                            "
                        />

                        <div className="
                            absolute inset-0
                            bg-linear-to-br
                            from-white/10
                            to-transparent
                        " />

                    </div>

                    {/* CARD CONTENT */}
                    <div className="
                        relative z-10
                        flex flex-col
                        items-center
                        justify-between
                        h-full
                        text-[#f5e6ad]
                    ">

                        {/* CARD NUMBER */}
                        <span className="font-serif text-[15px] tracking-[4px]">
                            ✧ V ✧
                        </span>

                        {/* CENTRAL SYMBOL */}
                        <div className="
                            text-6xl
                            font-mono
                            font-bold
                            text-[#e8ca79]
                        ">
                            {"</>"}
                        </div>

                        {/* TITLE */}
                        <span className="
                            font-bold
                            text-[28px]
                            tracking-tight
                        ">
                            CSS Playground
                        </span>

                        {/* SUBTITLE */}
                        <span className="
                            font-mono
                            text-[8px]
                            tracking-[2px]
                            -mt-3
                        ">
                            EXPLORE • CREATE • PLAY
                        </span>

                        {/* BOTTOM DECORATION */}
                        <span className="text-[23px]">
                            ✧
                        </span>

                    </div>
                </div>
            </div>
        </div>
    );
});

Modal.displayName = "Modal";

export default Modal;