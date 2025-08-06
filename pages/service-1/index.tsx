import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service1 from "@/components/pages/service-1/service-1";

const Service1Page: NextPage = () => {
    return <>
        <Head>
            <title>Лазерная резка листового металла на заказ | HardMetal</title>
            <meta name={"description"}
                  content={"Услуга лазерной резки различных материалов с высокой точностью."}/>
        </Head>
        <NavContentFooterLayout>
            <Service1/>
        </NavContentFooterLayout>
    </>
}

export default Service1Page
