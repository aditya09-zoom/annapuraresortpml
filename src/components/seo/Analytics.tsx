export function Analytics() {
  return (
    <>
      <script
        async
        src="https://www.googletagmanager.com/gtm.js?id=GTM-MDMTW9ZF"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
        }}
      />
    </>
  );
}
