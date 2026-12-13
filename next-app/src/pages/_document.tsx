// Page frame shared by every page: language, the head tags all inner pages use, and the body class the old pages set.
import Document, { Html, Head, Main, NextScript, type DocumentContext, type DocumentInitialProps } from 'next/document';
import { CommonHead } from '@/components/CommonHead';

// The home page, the plan builder and the review dashboard have a plain body and their own head tags; everything else is an "inner" page.
const PLAIN = new Set(['/', '/index', '/create-plan', '/review']);

export default class LbDocument extends Document<{ plain: boolean }> {
  static async getInitialProps(ctx: DocumentContext): Promise<DocumentInitialProps & { plain: boolean }> {
    const initial = await Document.getInitialProps(ctx);
    return { ...initial, plain: PLAIN.has(ctx.pathname) };
  }
  render() {
    const plain = this.props.plain;
    return (
      <Html lang="en-IN">
        <Head>{plain ? null : <CommonHead />}</Head>
        <body className={plain ? undefined : 'subpg'}>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
