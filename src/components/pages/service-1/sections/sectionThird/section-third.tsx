import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import sectionThirdCss from "./section-thirdCss.module.css";

import first from "@/assets/images/service-7/sectionThird/1.png"
import second from "@/assets/images/service-7/sectionThird/2.png"
import third from "@/assets/images/service-7/sectionThird/3.png"
import four from "@/assets/images/service-7/sectionThird/4.png"

import poster from "@/assets/images/service-7/sectionThird/poster.png";
import ListFourElementsTwoTwo from "../../../../list-four-elements-two-two/list-four-elements-two-two";
import ListFourElementsTwoTwoItem
    from "../../../../list-four-elements-two-two/list-four-elements-two-two-item/list-four-elements-two-two-item";

const SectionThird = () => {
    return <section>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={sectionThirdCss.content}>
                    <h1 className={sectionThirdCss.title}>Лазерная резка металлов</h1>
                    <ListFourElementsTwoTwo>
                        <ListFourElementsTwoTwoItem title={"Сталь"} image={first}
                                                    imageAlt={"steel"}/>
                        <ListFourElementsTwoTwoItem title={"Алюминий"} image={second}
                                                    imageAlt={"aluminum"}/>
                        <ListFourElementsTwoTwoItem title={"Нержавейка"} image={third}
                                                    imageAlt={"stainless steel"}/>
                        <ListFourElementsTwoTwoItem title={"Цветной металл"} image={four}
                                                    imageAlt={"non-ferrous metal"}/>
                    </ListFourElementsTwoTwo>
                    <div className={sectionThirdCss.videoWrapper}>
                        <div className={sectionThirdCss.video}>
                            <video controls={true} playsInline={true} poster={poster.src} loop={true}
                                   autoPlay={true} muted={true}>
                                <source
                                    src={"/videos/3.mp4"}
                                    type={'video/mp4; codecs="avc1.42E01E, mp4a.40.2"'}/>
                                <source src="/videos/3.webm"
                                        type={'video/webm; codecs="vp8, vorbis"'}/>
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
}

export default SectionThird;
