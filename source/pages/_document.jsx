import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html className="h-full">
      <Head>
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <body className="h-full bg-white text-black dark:bg-[--main-dark-color] dark:text-white transition-colors">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
