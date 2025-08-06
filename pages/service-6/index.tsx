import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service6 from "../../src/components/pages/service-6/service-6";

const Service6Page: NextPage = () => {
    return <>
        <Head>
            <title>Услуги по жидкой покраске металла, пластика и дерева в Москвке и МО. | HardMetal</title>
            <meta name={"description"}
                  content={"Профессиональная жидкая покраска металла, пластика и дерева."}/>
        </Head>
        <NavContentFooterLayout>
            <Service6/>
        </NavContentFooterLayout>
    </>
}

export default Service6Page
