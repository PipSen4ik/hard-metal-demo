import type {AppProps} from 'next/app'
import Head from "next/head"

import 'antd/lib/tabs/style/index.css'
import "../src/general_styles/appCss.css"

function MyApp({Component, pageProps}: AppProps) {

    return <>
        <Head>
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"/>
            <link rel="icon" href="/favicon.ico" type="image/x-icon"/>
            <meta name="apple-mobile-web-app-title" content="HardMetal"/>
            <meta name="msapplication-TileColor" content="#da532c"/>
            <meta name="theme-color" content="#ffffff"/>
        </Head>
        <Component {...pageProps} />
    </>
}

export default MyApp
