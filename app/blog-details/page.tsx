import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/blog-details/Section1";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Blog details" />
                <Section1 />
            </Layout>
        </>
    );
}
