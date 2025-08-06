import React from 'react';

import Service3Css from "./service-3Css.module.css"

import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second";
import SectionFour from "./sections/sectionFour/section-four";
import SectionFive from "./sections/sectionFive/section-five-container";
import SectionSeven from "./sections/sectionSeven/section-seven";
import SectionSix from "./sections/sectionSix/section-six";
import SectionThird from "./sections/sectionThird/section-third";

const Service3 = () => {
    return <>
        <Header/>
        <div className={Service3Css.bothBCGWithOut}>
            <div className={Service3Css.bothBCG}>
                <SectionFirst/>
                <SectionSecond/>
            </div>
            <SectionThird/>
            <SectionFour/>
            <SectionFive/>
            <SectionSix/>
            <SectionSeven/>
        </div>
    </>
}

export default Service3;
