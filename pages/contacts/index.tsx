import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Contacts from "../../src/components/pages/contacts/contacts";

const ContactsPage: NextPage = () => {
    return <>
        <Head>
            <title>Контакты - HardMetal, Проиводство металлоизделий</title>
            <meta name={"description"}
                  content={"Контакты компании ХардМетал. Услуги по металлообработки и порошковой покраски. МО, Балашиха, улица Грайвороново дом 4."}/>
        </Head>
        <NavContentFooterLayout>
            <Contacts/>
        </NavContentFooterLayout>
    </>
}

export default ContactsPage
