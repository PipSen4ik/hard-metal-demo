import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service5 from "@/components/pages/service-5/service-5";

const Service5Page: NextPage = () => {
    return <>
        <Head>
            <title>Гибка листового металла Москва. Любой сложности на заказ | HardMetal</title>
            <meta name={"description"}
                  content={"Гибка листового металла на заказ."}/>
        </Head>
        <NavContentFooterLayout>
            <Service5/>
        </NavContentFooterLayout>
    </>
}

export default Service5Page
