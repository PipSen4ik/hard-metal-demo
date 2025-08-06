import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service4 from "../../src/components/pages/service-4/service-4";

const Service4Page: NextPage = () => {
    return <>
        <Head>
            <title>Изготовление металлических изделий на заказ | HardMetal</title>
            <meta name={"description"}
                  content={"Производство изделий из металла любой сложности в заданный срок в Москве."}/>
        </Head>
        <NavContentFooterLayout>
            <Service4/>
        </NavContentFooterLayout>
    </>
}

export default Service4Page
