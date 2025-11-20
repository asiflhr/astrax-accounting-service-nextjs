interface PageHeaderProps {
    title: string;
}

export default function PageHeader({ title }: PageHeaderProps) {
    return (
        <>
            {/*accounting-service-header 1*/}
            <section className="accounting-service-header-1 position-relative pt-150 overflow-hidden">
                <div className="container position-relative z-1">
                    <div className="row">
                        <div className="col-md-12 text-center">
                            <span className="btn-text text-primary rounded-pill px-2 py-1 bg-white border border-primary border-opacity-25">roi business growth</span>
                            <h1 className="mt-3 mb-0 pb-150 text-anime-style-2">{title}</h1>
                        </div>
                    </div>
                </div>
                <div className="position-relative mt-120 z-1">
                    <div className="position-relative z-1 wow img-custom-anim-right">
                        <div className="w-100 image-banner" data-background="assets/imgs/pages/accounting-service/page-about/img-banner.png" />
                    </div>
                    <div className="container position-absolute top-50 start-50 translate-middle h-100">
                        <div className="position-absolute top-0 start-100 translate-middle z-0">
                            <div className="opacity-10">
                                <svg className=" pb-7 pe-10" data-aos="fade-up" xmlns="http://www.w3.org/2000/svg" width={656} height={750} viewBox="0 0 656 750" fill="none">
                                    <path d="M62.4793 598.209V223.753L327.972 71.9906L593.53 223.753V526.219L327.972 678.009L187.429 597.656V296.287L327.972 215.944L468.571 296.287V453.675L327.972 534.028L312.387 525.122V368.841L390.939 323.916L327.972 287.934L249.908 332.587V561.375L327.972 606.019L531.051 489.928V260.034L327.972 143.981L124.959 260.034V633.909L327.972 750L656 562.5V187.5L327.972 0L0 187.5V562.5L62.4793 598.209Z" fill="#292929" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
