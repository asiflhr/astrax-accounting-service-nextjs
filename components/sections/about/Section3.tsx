import Link from "next/link";

export default function Section3({ bg, classList }: any) {
    return (
        <>
            {/*accounting-service-about section 4*/}
            <section className="accounting-service-about-section-4 position-relative overflow-hidden">
                <div className="position-relative">
                    <div className={`bg-secondary-2 ${bg} position-absolute top-0 w-100 h-50`} />
                    <div className="container position-relative z-1">
                        <div data-aos="fade-up" className="position-relative bg-primary p-5 d-flex flex-lg-row flex-column gap-4 align-items-center justify-content-between rounded-4">
                            <div className="d-flex align-items-center ">
                                <div className="avatar-1 icon-100 icon-shape rounded-circle overflow-hidden">
                                    <img src="assets/imgs/pages/accounting-service/page-about/avatar-1.png" alt="AstraX" />
                                </div>
                                <div className="avatar-2 icon-100 icon-shape rounded-circle overflow-hidden">
                                    <img src="assets/imgs/pages/accounting-service/page-about/avatar-2.png" alt="AstraX" />
                                </div>
                            </div>
                            <h5 className="text-white mb-0 text-lg-start text-center">Take action now to ensure compliance and grow your business stress-free.</h5>
                            <div>
                                <Link href="/contact" data-text="book a call" className="btn-change-text btn-white text-nowrap">
                                    <span>book a call</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                        <g clipPath="url(#clip0_1326_2366)">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#292929" />
                                        </g>
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container position-relative pb-120 pt-120">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="position-relative d-inline-block mt-lg-0 mt-5">
                                <img data-aos="fade-right" className="rounded-3 position-relative z-1" src="assets/imgs/pages/accounting-service/page-about/img-2.png" alt="AstraX" />
                            </div>
                        </div>
                        <div className="col-lg-6 mt-lg-0 mt-5">
                            <span className="btn-text text-primary rounded-pill px-2 py-1 bg-white border border-primary border-opacity-25">FAQ</span>
                            <h2 className="text-dark mt-3 mb-7 text-anime-style-3">
                                Get every a. <span>&amp; question</span>
                            </h2>
                            <div className="accordion">
                                <div className="px-0 card border-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={0}>
                                    <div className="p-0 card-header border-0 rounded-3">
                                        <Link className="p-5 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-1">
                                            <h6 className="text-dark fs-20 mb-0">How to develop a wesbite?</h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-1" className="collapse show" data-bs-parent=".accordion">
                                        <p className="px-5 fs-6 fw-regular">Business is what you're offered four times a year by designers and style is what you choose. The key to style is learning who you are which takes years.</p>
                                    </div>
                                </div>
                                <div className="px-0 card border-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={200}>
                                    <div className="p-0 card-header border-0 rounded-3">
                                        <Link className="collapsed p-5 pb-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-2">
                                            <h6 className="text-dark fs-20 mb-0">How can I got componants?</h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-2" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-5 fs-6 fw-regular">Business is what you're offered four times a year by designers and style is what you choose. The key to style is learning who you are which takes years.</p>
                                    </div>
                                </div>
                                <div className="px-0 card border-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={400}>
                                    <div className="p-0 card-header border-0 rounded-3">
                                        <Link className="collapsed p-5 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-3">
                                            <h6 className="text-dark fs-20 mb-0">Where I can get free videos?</h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-3" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-5 fs-6 fw-regular">Business is what you're offered four times a year by designers and style is what you choose. The key to style is learning who you are which takes years.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`pb-120 wow img-custom-anim-left mask-image ${classList}`}>
                    <div className="scroll-move-left">
                        <h1 className="fs-140 text-nowrap mb-0 text-primary">Imposed on individuals &amp; businesses based on their income</h1>
                    </div>
                </div>
            </section>
        </>
    );
}
