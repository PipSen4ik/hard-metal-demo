import React from 'react';

import service8Css from "./service-8Css.module.css"

import Header from "./sections/header/header";
import SectionFirst from "./sections/sectionFirst/section-first";
import SectionSecond from "./sections/sectionSecond/section-second-container";

const Service8 = () => {
    return <>
        <Header/>
        <div className={service8Css.bothBCG}>
            <SectionFirst/>
            <SectionSecond/>
        </div>
    </>
}

export default Service8;
