import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/services/Section1";
import Section3 from "@/components/sections/about/Section3";
import Section2 from "@/components/sections/services/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="What we do" />
                <Section1 />
                <Section3 classList="d-none" bg="d-none" />
                <Section2 />
            </Layout>
        </>
    );
}
