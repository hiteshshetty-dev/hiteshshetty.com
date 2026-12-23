import Script from "next/script";

const Analytics = () => {
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id="cd0b50a8-b74f-4f8c-96ca-440421507e56"
      // Count the live site only, not local, test or CI runs.
      data-domains="hiteshshetty.com"
      strategy="lazyOnload"
    />
  );
};

export default Analytics;
