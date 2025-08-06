import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import sectionSecondCss from "./section-secondCss.module.css"

import laser2 from "@/assets/images/service-7/sectionSecond/laser2.png";

import Image from "next/image"

const sectionSecond = () => {
    return <section>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={sectionSecondCss.content}>
                    <h1 className={sectionSecondCss.titlePipeCutting}>Параметры лазерного станка №2</h1>
                    <div className={sectionSecondCss.sizeWrapper}>
                        <div className={sectionSecondCss.sizeImg}>
                            <Image src={laser2} alt={"laser2"}/>
                        </div>
                        <div className={sectionSecondCss.size}>
                            <h2>Размеры:</h2>
                            <ul>
                                <li><p>Длина листа до 3 м</p></li>
                                <li><p>Толщина до 15 мм</p></li>
                                <li><p>Ширина листа 1,5 м</p></li>
                                <li><p>Точность 0,05 мм</p></li>
                            </ul>
                            <div className={sectionSecondCss.durability}>
                                <h2>Оптоволоконный лазерный станок:</h2>
                                <p>Лазерные станки могут обрабатывать широкий спектр материалов, включая металлы, пластик, керамику, стекло, дерево и т.д. Благодаря этой универсальности, они используются в различных отраслях, таких как авиация, медицина, электроника, и другое.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
}

export default sectionSecond;
