import { NextPageContext } from 'next';
import Link from 'next/link';
import Head from 'next/head';

interface ErrorProps {
  statusCode?: number;
}

function Error({ statusCode }: ErrorProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 text-center">
      <Head>
        <title>{statusCode ? `${statusCode} Error` : 'An error occurred'} | EduEquity AI</title>
      </Head>
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full">
        <h1 className="text-6xl font-extrabold text-primary mb-2">
          {statusCode || 'Oops!'}
        </h1>
        <h2 className="text-xl font-bold text-gray-800 mb-3">
          {statusCode === 404
            ? 'Page Not Found'
            : statusCode
            ? `A server-side error occurred (${statusCode})`
            : 'An unexpected client-side error occurred'}
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          {statusCode === 404
            ? "The page you are looking for doesn't exist or has been moved."
            : 'Please return to the home page or try refreshing.'}
        </p>
        <Link
          href="/"
          className="btn btn-primary px-6 py-3 rounded-full text-sm font-semibold shadow-md hover:bg-primary-dark transition inline-block"
        >
          Back to Home Page
        </Link>
      </div>
    </div>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
