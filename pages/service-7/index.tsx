import type {NextPage} from 'next'
import Head from "next/head";

import NavContentFooterLayout from "../../src/components/layouts/nav-content-footer-layout";
import Service7 from "../../src/components/pages/service-7/service-7";

const Service7Page: NextPage = () => {
    return <>
        <Head>
            <title>Производство высококачественных опор освещения и закладных для гражданского и промышленного
                строительства | HardMetal</title>
            <meta name={"description"}
                  content={"Опоры освещения и закладные детали - производство в Москве и МО."}/>
        </Head>
        <NavContentFooterLayout>
            <Service7/>
        </NavContentFooterLayout>
    </>
}

export default Service7Page
