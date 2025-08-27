import { getSession } from "next-auth/react";
import HomePage from "../components/template/HomePage";
import Head from "next/head";

export default function Home() {
  <Head>
    <title>todo app</title>
  </Head>
  return <HomePage />;
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return {
      redirect: {
        destination: "/signin",
        permanent: false,
      },
    };
  }

  return { props: {} };
}
