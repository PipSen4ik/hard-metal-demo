import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import sectionFourCss from "./section-fourCss.module.css";

import first from "@/assets/images/service-7/sectionFour/1.jpg";
import second from "@/assets/images/service-7/sectionFour/2.jpg";
import third from "@/assets/images/service-7/sectionFour/3.jpg";
import four from "@/assets/images/service-7/sectionFour/4.jpg";
import five from "@/assets/images/service-7/sectionFour/5.jpg";
import six from "@/assets/images/service-7/sectionFour/6.jpg";
import seven from "@/assets/images/service-7/sectionFour/7.jpg";
import eight from "@/assets/images/service-7/sectionFour/8.jpg";

import SwiperExamplesWork from "../../../../swiper-examples-work/swiper-examples-work-container";

const SectionFour = () => {
    const slides = [
        {image: first, imageAlt: "first"},
        {image: second, imageAlt: "second"},
        {image: third, imageAlt: "third"},
        {image: four, imageAlt: "four"},
        {image: five, imageAlt: "five"},
        {image: six, imageAlt: "six"},
        {image: seven, imageAlt: "seven"},
        {image: eight, imageAlt: "eight"}
    ]

    return <section>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={sectionFourCss.content}>
                    <h1 className={sectionFourCss.titleExampleWorks}>Примеры работ</h1>
                </div>
            </div>
        </div>
        <div className={sectionFourCss.swiper}>
            <SwiperExamplesWork slidesInfo={slides}/>
        </div>
    </section>
}

export default SectionFour;
