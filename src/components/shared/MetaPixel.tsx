const META_PIXEL_ID = "30047229411529639";
const META_DOMAIN_VERIFICATION = "yjx8k6op00s6p7t8cqsjdnw07kicey";

// The b24 listener covers forms inside the Bitrix24 widget; it fires only after a successful send.
const PIXEL_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
window.addEventListener('b24:form:send:success',function(){fbq('track','Lead');});`;

/** Goes inside <head>: domain verification tag + Meta Pixel base code. */
export function MetaPixelHead() {
  return (
    <>
      <meta name="facebook-domain-verification" content={META_DOMAIN_VERIFICATION} />
      <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: PIXEL_SCRIPT }} />
    </>
  );
}

/** Goes inside <body>: an <img> is not valid HTML inside a <head> noscript. */
export function MetaPixelNoscript() {
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
}
