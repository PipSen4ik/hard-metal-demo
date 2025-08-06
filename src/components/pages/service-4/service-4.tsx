import React from 'react';

import service4Css from "./service-4Css.module.css"

import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second";
import SectionThird from "./sections/sectionThird/section-third";
import SectionFour from "./sections/sectionFour/section-four";
import SectionFive from "./sections/sectionFive/section-five";

const Service4 = () => {
    return <>
        <Header/>
        <div className={service4Css.bothBCGWithOut}>
            <div className={service4Css.bothBCGFirst}>
                <SectionFirst/>
                <SectionSecond/>
            </div>
            <div className={service4Css.bothBCGSecond}>
                <SectionThird/>
                <SectionFour/>
            </div>
            <SectionFive/>
        </div>
    </>
}

export default Service4;
