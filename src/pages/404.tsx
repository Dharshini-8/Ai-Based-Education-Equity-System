import Link from 'next/link';
import Head from 'next/head';

export default function Custom404() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 text-center">
      <Head>
        <title>404 - Page Not Found | EduEquity AI</title>
      </Head>
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full">
        <span className="text-6xl font-extrabold text-primary block mb-2">404</span>
        <h1 className="text-2xl font-bold text-gray-800 mb-3">Page Not Found</h1>
        <p className="text-gray-500 text-sm mb-6">
          We couldn't find the page you were looking for. It might have been moved or removed.
        </p>
        <Link
          href="/"
          className="btn btn-primary px-6 py-3 rounded-full text-sm font-semibold shadow-md hover:bg-primary-dark transition inline-block"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
