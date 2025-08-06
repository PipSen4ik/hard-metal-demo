import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import sectionFirstCss from "./section-firstCss.module.css"

import bending from "@/assets/images/service-4/sectionFirst/bending.png"

import Image from "next/image"

const SectionFirst = () => {
    return <section>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={sectionFirstCss.content}>
                    <h1 className={sectionFirstCss.titlePipeCutting}>Параметры листогиба</h1>
                    <div className={sectionFirstCss.sizeWrapper}>
                        <div className={sectionFirstCss.sizeImg}>
                            <Image src={bending} alt={"bending"}/>
                        </div>
                        <div className={sectionFirstCss.durability}>
                            <h2>Гидравлический листогиб:</h2>
                            <p>Гибка металла позволяет обработать металл не причиняя повреждений и не нарушая рабочих характеристик, при этом сохраняя необходимый радиус изгиба.</p>
                        </div>
                        <div className={sectionFirstCss.size}>
                            <h2>Размеры:</h2>
                            <ul>
                                <li><p>Длина гибки до 4050 мм</p></li>
                                <li><p>Толщина листа до 40 мм</p></li>
                                <li><p>Гибочное усилие 220 т</p></li>
                                <li><p>Точность 0,05 мм</p></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
}

export default SectionFirst;