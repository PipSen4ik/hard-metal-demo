import React, {RefObject} from 'react';

import appCss from '../../general_styles/appCss.module.css';
import navCss from "./navCss.module.css"

import logo from "../../assets/images/general/logo.png"

import Phone from "../phone/phone";

import Link from "next/link"
import Image from "next/image"

import arrow from "../../assets/images/nav/arrow.svg"

type propTypes = {
    handleClick: () => void,
    refMenuButton: RefObject<HTMLLIElement>,
    refMenu: RefObject<HTMLDivElement>,
    className: string
    handleIsCurrentPage: (path: string) => void
}

const Nav: React.FC<propTypes> = ({handleClick, handleIsCurrentPage, refMenu, refMenuButton, className}) => {
    return <nav className={navCss.nav}>
        <div className={appCss.container + " " + navCss.colorBCG}>
            <div className={appCss.content}>
                <ul className={navCss.col3 + " " + navCss.list + " " + className}>
                    <li className={navCss.logo}>
                        <Link href={"/"}>
                            <a><Image alt={"logo"} src={logo}/></a>
                        </Link>
                    </li>
                    <div ref={refMenu} className={navCss.wrapperMenu}>
                        <div className={navCss.menu}>
                            <li>
                                <ul>
                                    <li>
                                        <Link href={"/service-4"}>
                                            <a onClick={() => handleIsCurrentPage("/service-4")}>
                                                <p>Металлоизделия</p></a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={"/service-1"}>
                                            <a onClick={() => handleIsCurrentPage("/service-1")}><p>Лазерная
                                                резка</p></a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={"/service-7"}>
                                            <a onClick={() => handleIsCurrentPage("/service-7")}><p>Опоры
                                                освещения</p>
                                            </a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={"/service-5"}>
                                            <a onClick={() => handleIsCurrentPage("/service-5")}><p>Листогиб</p>
                                            </a>
                                        </Link>
                                    </li>
                                </ul>
                                <div>
                                    <p>Металлопродукция</p>
                                    <Image src={arrow} alt={"arrow"}/>
                                </div>
                            </li>
                            <li>
                                <ul>
                                    <li>
                                        <Link href={"/service-3"}>
                                            <a onClick={() => handleIsCurrentPage("/service-3")}><p>Порошковая
                                                покраска</p></a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={"/service-6"}>
                                            <a onClick={() => handleIsCurrentPage("/service-6")}><p>Жидкая
                                                покраска</p></a>
                                        </Link>
                                    </li>
                                </ul>
                                <div>
                                    <p>Покраска</p>
                                    <Image src={arrow} alt={"arrow"}/>
                                </div>
                            </li>
                            <li>
                                <Link href={"/service-2"}>
                                    <a onClick={() => handleIsCurrentPage("/service-2")}><p>Пескоструй</p></a>
                                </Link>
                            </li>
                            <li>
                                <Link href={"/service-8"}>
                                    <a onClick={() => handleIsCurrentPage("/service-8")}><p>Резка труб</p></a>
                                </Link>
                            </li>
                            <li>
                                <Link href={"/contacts"}>
                                    <a onClick={() => handleIsCurrentPage("/contacts")}><p>Контакты</p></a>
                                </Link>
                            </li>
                        </div>
                    </div>
                    <li className={navCss.phoneWrapper}>
                        <Phone anotherClassName={navCss.phone} phoneNumber={"+7 (999) 999-99-99"}/>
                    </li>
                    <li className={navCss.burgMenu} onClick={handleClick} ref={refMenuButton}>
                        <div className={navCss.cross}/>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
}

export default Nav;
