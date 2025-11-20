import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/service-details/Section1";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Service details" />
                <Section1 />
            </Layout>
        </>
    );
}
