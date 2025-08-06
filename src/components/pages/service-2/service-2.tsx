import React from 'react';
import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second";
import service2Css from "./service-2Css.module.css"

const Service2 = () => {
    return <>
        <Header/>
        <div className={service2Css.bothBCG}>
            <SectionFirst/>
            <SectionSecond/>
        </div>
    </>
}

export default Service2;
