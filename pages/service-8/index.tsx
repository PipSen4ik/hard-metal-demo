import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service8 from "../../src/components/pages/service-8/service-8";

const Service8Page: NextPage = () => {
    return <>
        <Head>
            <title>Резка труб в Москве. Длина до 12 метров | HardMetal</title>
            <meta name={"description"}
                  content={"Режем металлические трубы в нужный размер или необходимый для транспортировки."}/>
        </Head>
        <NavContentFooterLayout>
            <Service8/>
        </NavContentFooterLayout>
    </>
}

export default Service8Page
