import React from 'react';
import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second";
import SectionThird from "./sections/sectionThird/section-third";
import SectionFour from "./sections/sectionFour/section-four";
import service5Css from "./service-5Css.module.css"

const Service5 = () => {
    return <>
        <Header/>
        <div className={service5Css.bothBCG}>
            <SectionFirst/>
            <SectionSecond/>
            <SectionThird/>
            <SectionFour/>
        </div>
    </>
}

export default Service5;
