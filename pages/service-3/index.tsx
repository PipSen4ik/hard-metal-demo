import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service3 from "../../src/components/pages/service-3/service-3";

const Service3Page: NextPage = () => {
    return <>
        <Head>
            <title>Порошковая покраска изделий из металла в Москве | HardMetal</title>
            <meta name={"description"}
                  content={"Услуги порошковой покраски крупногабаритных металлических изделий."}/>
        </Head>
        <NavContentFooterLayout>
            <Service3/>
        </NavContentFooterLayout>
    </>
}

export default Service3Page
