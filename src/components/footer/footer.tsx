import React from 'react';

import appCss from '../../general_styles/appCss.module.css';
import footerCss from "./footerCss.module.css"

import logo from "../../assets/images/general/logo.png"
import toTop from "../../assets/images/footer/toTop.svg"

import Link from "next/link"
import Image from "next/image"
import Feedback from "@/components/feedback-form/feedback";

type propTypes = {
    handleClickToTop: () => void;
}

const Footer: React.FC<propTypes> = ({handleClickToTop}) => {
    return <footer className={footerCss.footer}>
        <div className={footerCss.footerUpperTop}>
            <div className={appCss.container}>
                <div className={appCss.content}>
                    <div className={footerCss.content}>
            <Feedback/>
                    </div>
                </div>
                </div>
        </div>
        <div className={footerCss.footerTop}>
            <div className={appCss.container}>
                <div className={appCss.content}>
                    <div className={footerCss.content}>
                        <div className={footerCss.info}>
                            <div><Link href={"/"}><a>
                                <Image alt={"logo"} src={logo}/>
                            </a></Link></div>
                            <div><a href={"tel:+7 (999) 999-99-99"}><p>+7 (999) 999-99-99</p></a></div>
                            <div><p>tp@test.ru</p></div>
                        </div>
                        <div className={footerCss.linksFirst}>
                            <ul>
                                <li><Link href={"/service-1"}><a><p>Лазерная резка</p></a></Link></li>
                                <li><Link href={"/service-4"}><a><p>Металлоизделия</p></a></Link></li>
                                <li><Link href={"/service-3"}><a><p>Порошковая поскраска</p></a></Link></li>
                                <li><Link href={"/service-6"}><a><p>Жидкая покраска</p></a></Link></li>
                                <li><Link href={"/service-7"}><a><p>Опоры освещения</p></a></Link></li>
                            </ul>
                        </div>
                        <div className={footerCss.linksSecond}>
                            <ul>
                                <li><Link href={"/service-2"}><a><p>Пескоструй</p></a></Link></li>
                                <li><Link href={"/service-5"}><a><p>Листогиб</p></a></Link></li>
                                <li><Link href={"/service-8"}><a><p>Резка труб</p></a></Link></li>
                                <li><Link href={"/contacts"}><a><p>Контакты</p></a></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className={footerCss.footerBottom}>
            <div className={appCss.container}>
                <div className={appCss.content}>
                    <div className={footerCss.content}>
                        <div className={footerCss.toTop} onClick={handleClickToTop}><Image alt={"toTop"}
                                                                                           src={toTop}/></div>
                        <div className={footerCss.privacy}><p>© 2023 ХардМетал. Все права защищены</p></div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
}

export default Footer;
