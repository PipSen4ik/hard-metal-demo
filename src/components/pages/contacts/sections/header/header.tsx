import React from 'react';

import appCss from "../../../../../general_styles/appCss.module.css";
import headerCss from "./headerCss.module.css"

import painting from "../../../../../assets/images/contacts/header/painting.jpg"
import phone from "../../../../../assets/images/contacts/header/phone.svg"
import mail from "../../../../../assets/images/contacts/header/mail.svg"
import link from "../../../../../assets/images/contacts/header/link.svg"
import place from "../../../../../assets/images/contacts/header/place.svg"

import Image from "next/image"
import ListOfContacts from "../../../../list-of-contacts/list-of-contacts";
import ListOfContactsItem from "../../../../list-of-contacts/list-of-contacts-item/list-of-contacts-item";

const Header = () => {
    return <header className={headerCss.header}>
        <div className={appCss.container}>
            <div className={appCss.content}>
                <div className={headerCss.content}>
                    <div className={headerCss.text}>
                        <h1 className={headerCss.titleContacts}>Наши координаты</h1>
                        <ListOfContacts>
                            <ListOfContactsItem textHtml={"<a href='tel:+7999999999'>+7 (999) 999-99-99</a>"}
                                                image={phone} imageAlt={"Телефон"}/>
                            <ListOfContactsItem textHtml={"<a href='tel:+788888888'>+7 (888) 88-88-88</a>"}
                                                image={phone} imageAlt={"Телефон"}/>
                            <ListOfContactsItem textHtml={"<a href='mailto:tp@test.ru'>tp@test.ru</a>"}
                                                image={mail} imageAlt={"Почта"}/>
                            <ListOfContactsItem textHtml={"<a href='https://test.ru'>test.ru<a/>"}
                                                image={link} imageAlt={"Ссылка"}/>
                            <ListOfContactsItem textHtml={"МО, Балашиха,</br>улица Грайвороново дом 4"}
                                                image={place}
                                                imageAlt={"Место"}/>
                            <ListOfContactsItem textHtml={"Москва,</br> Красная площадь"}
                                                image={place}
                                                imageAlt={"Место"}/>
                        </ListOfContacts>
                    </div>
                    <div className={headerCss.img}><Image src={painting} alt={"painting"}/></div>
                </div>
            </div>
        </div>
    </header>
}

export default Header;
