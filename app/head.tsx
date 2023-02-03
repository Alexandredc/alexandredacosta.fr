import Script from 'next/script';

export default function Head() {
  return (
    <>
      <title>Alexandre DA COSTA | Full-stack Javascript lead developer at Paris</title>
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta
        name="description"
        content="Full-stack Javascript lead developer at Paris. Technology stack : Javascript, NodeJS, TypeScript, Google Cloud Platform, Docker, MongoDB, MySQL, Git, AngularJS, HapiJS, ExpressJS, REST"
      />
      <link rel="icon" href="/favicon.ico" />
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=G-K0JHTS4FW6`} />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-K0JHTS4FW6', {
              page_path: window.location.pathname,
            });
          `
        }}
      />
    </>
  );
}
