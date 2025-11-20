import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/blog/Section1";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Blog & insights" />
                <Section1 />
            </Layout>
        </>
    );
}
