import '../../styles/globals.css'
import type { AppProps } from 'next/app'
import { Provider } from 'react-redux'
import { useStore } from '../redux/store'
import { Toaster } from 'react-hot-toast'
import Head from 'next/head'

import Router from 'next/router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

//Binding events. 
Router.events.on('routeChangeStart', () => NProgress.start()); 
Router.events.on('routeChangeComplete', () => NProgress.done()); 
Router.events.on('routeChangeError', () => NProgress.done());  

function MyApp({ Component, pageProps }: AppProps) {
    const store = useStore(pageProps.initialReduxState)

    return <Provider store={store}>
        <Toaster
            position="top-center"
            reverseOrder={false}
            gutter={8}
        />
        <Head>
            <title>CSLaunchpad | Getting into tech made easy</title>
            <meta charSet="utf-8" />
            <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            <meta name="author" content="Abayomi Olatunji" />
            <meta name="description" content="CS launchpad is an E-learning platform that is centered on helping newbies get a foundational knowledge on the ondemand Tech skills across the world." />
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
            <link rel="manifest" href="/site.webmanifest" />
        </Head>
        <Component {...pageProps} />
    </Provider>
}
export default MyApp
