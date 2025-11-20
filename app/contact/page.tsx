import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/contact/Section1";
import Section2 from "@/components/sections/contact/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Get in touch" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
