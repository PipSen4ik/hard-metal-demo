import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import sectionSecondCss from "./section-secondCss.module.css";

import first from "@/assets/images/service-4/sectionSecond/1.png"
import second from "@/assets/images/service-4/sectionSecond/2.png"
import third from "@/assets/images/service-4/sectionSecond/3.png"
import four from "@/assets/images/service-4/sectionSecond/4.png"

import ListFourElementsTwoTwo from "../../../../list-four-elements-two-two/list-four-elements-two-two";
import ListFourElementsTwoTwoItem
    from "../../../../list-four-elements-two-two/list-four-elements-two-two-item/list-four-elements-two-two-item";

const SectionSecond = () => {
    return <section>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={sectionSecondCss.content}>
                    <h1 className={sectionSecondCss.title}>Виды металлов</h1>
                    <ListFourElementsTwoTwo>
                        <ListFourElementsTwoTwoItem title={"Оцинкованная сталь"} image={first}
                                                    imageAlt={"steel"}/>
                        <ListFourElementsTwoTwoItem title={"Алюминий"} image={second}
                                                    imageAlt={"aluminum"}/>
                        <ListFourElementsTwoTwoItem title={"Нержавейка"} image={third}
                                                    imageAlt={"stainless steel"}/>
                        <ListFourElementsTwoTwoItem title={"Цветной металл"} image={four}
                                                    imageAlt={"non-ferrous metal"}/>
                    </ListFourElementsTwoTwo>
                </div>
            </div>
        </div>
    </section>
}

export default SectionSecond;
