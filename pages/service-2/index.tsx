import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service2 from "@/components/pages/service-2/service-2";

const Service2Page: NextPage = () => {
    return <>
        <Head>
            <title>Пескоструйная обработка металлических изделий | HardMetal</title>
            <meta name={"description"}
                  content={"Услуги пескоструйной обработки в Москве и Москвоской области - очистка и покраска."}/>
        </Head>
        <NavContentFooterLayout>
            <Service2/>
        </NavContentFooterLayout>
    </>
}

export default Service2Page
