import React from 'react';

import service1Css from "./service-1Css.module.css"

import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second";
import SectionThird from "./sections/sectionThird/section-third";
import SectionFour from "./sections/sectionFour/section-four";

const MetalForging = () => {
    return <>
        <Header/>
        <div className={service1Css.bothBCG}>
            <SectionFirst/>
            <SectionSecond/>
            <SectionThird/>
            <SectionFour/>
        </div>
    </>
}

export default MetalForging;
