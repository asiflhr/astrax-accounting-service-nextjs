import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*accounting-service-details home section 2*/}
            <section className="accounting-service-details-section-2 position-relative overflow-hidden pt-120 pb-150">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 pe-lg-5">
                            <h2 className="ds-6 mb-4 text-anime-style-2">Intro service</h2>
                            <p data-aos="fade-up">At astrax, we empower businesses and individuals to achieve financial success. With expertise in investment strategies, financial planning, and market insights, we offer personalized solutions that drive growth and stability. Whether you're a startup, an established business, or an individual looking to secure your financial future, we are here to guide you every step of the way.</p>
                            <p data-aos="fade-up">Financial Planning &amp; Analysis (FP&amp;A) is a critical function for businesses aiming to achieve sustainable growth, profitability, and financial health. It involves forecasting future financial performance, analyzing historical data, and providing actionable insights to guide strategic decisions. At astrax, we help you stay ahead by delivering accurate, data-driven financial planning that aligns with your business goals. Predict future revenue based on historical trends, market conditions, and business growth initiatives. Develop comprehensive budgets to manage operating and capital expenses effectively.</p>
                            <img className="rounded-4 my-6" data-aos="zoom-in" src="assets/imgs/pages/accounting-service/page-service-details/img-1.png" alt="AstraX" />
                            <h5 className="mb-3 text-anime-style-2">Core features</h5>
                            <p data-aos="fade-up">Compare actual financial performance against budgets and forecasts to identify variances and understand their causes. Monitor critical financial metrics such as cash flow, profit margins, and return on investment (ROI) to evaluate performance. Align your financial strategy with your long-term business objectives. Optimize the allocation of resources to ensure maximum return on investment.</p>
                            <ul className="list-unstyled mb-0 border rounded-4 mt-5" data-aos="fade-up">
                                <li className="flex-fill p-3 border-bottom">
                                    <p className="mb-0">
                                        <span className="text-dark fw-medium">Advanced Financial Modeling:</span> Build robust models to simulate different business scenarios and their financial outcomes.
                                    </p>
                                </li>
                                <li className="flex-fill p-3 border-bottom">
                                    <p className="mb-0">
                                        <span className="text-dark fw-medium">Dashboards and Reporting Tools:</span> Gain real-time insights through intuitive, customized dashboards ensuring you're prepared for uncertainties.
                                    </p>
                                </li>
                                <li className="flex-fill p-3 border-bottom">
                                    <p className="mb-0">
                                        <span className="text-dark fw-medium">Reporting Tools:</span> Leverage historical data to identify trends and inform future strategies Gain real-time insights through intuitive, customized dashboards.
                                    </p>
                                </li>
                                <li className="flex-fill p-3">
                                    <p className="mb-0">
                                        <span className="text-dark fw-medium">BCapital Allocation:</span> Optimize the allocation of resources to ensure maximum return on investment align your financial strategy with your long-term business objectives.
                                    </p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-4 ps-lg-5 mt-lg-0 mt-8">
                            <div className="border p-5 rounded-4" data-aos="fade-up">
                                <h6 className="mb-3 pb-3 border-bottom">Our Services</h6>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Investments</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Online Business</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Tax &amp; Declaration</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Customer Strategy</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Private Equality</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                                <Link href="#" className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-medium">Corporate Solution</span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                            </div>
                            <div className="mt-4 rounded-4 p-4 bg-light" data-aos="fade-up">
                                <Link href="#" className="d-flex justify-content-between align-items-center">
                                    <span>
                                        <img src="assets/imgs/template/icons/file-pdf.svg" alt="AstraX" />
                                        <span className="fw-semibold ms-2">Business PDF</span>
                                    </span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                            </div>
                            <div className="mt-3 rounded-4 p-4 bg-light" data-aos="fade-up" data-aos-delay={200}>
                                <Link href="#" className="d-flex justify-content-between align-items-center">
                                    <span>
                                        <img src="assets/imgs/template/icons/file.svg" alt="AstraX" />
                                        <span className="fw-semibold ms-2">Video PDF</span>
                                    </span>
                                    <img src="assets/imgs/template/icons/long-arrow-right.svg" alt="AstraX" />
                                </Link>
                            </div>
                            <div className="mt-4 px-5 py-6 bg-green-2 rounded-4" data-aos="fade-up">
                                <h6 className="text-white mb-5">How can we help you?</h6>
                                <form action="#" className="input-group">
                                    <div className="position-relative mb-3 w-100">
                                        <input type="text" className="py-3 ps-4 form-control rounded-4 border-0 bg-white bg-opacity-10" name="name" placeholder="Your name" />
                                        <div className="position-absolute top-50 end-0 translate-middle-y px-4 border-start border-white border-opacity-25">
                                            <img src="assets/imgs/template/icons/user-w.svg" alt="AstraX" />
                                        </div>
                                    </div>
                                    <div className="position-relative mb-3 w-100">
                                        <input type="text" className="py-3 ps-4 form-control rounded-4 border-0 bg-white bg-opacity-10" name="name" placeholder="Email address" />
                                        <div className="position-absolute top-50 end-0 translate-middle-y px-4 border-start border-white border-opacity-25">
                                            <img src="assets/imgs/template/icons/email-white.svg" alt="AstraX" />
                                        </div>
                                    </div>
                                    <div className="position-relative w-100">
                                        <textarea name="message" id="message" cols={30} rows={8} className="py-3 ps-4 form-control message rounded-4 border-0 bg-white bg-opacity-10" placeholder="Message" defaultValue={""} />
                                        <div className="position-absolute top-0 end-0 px-4 py-3 border-start border-bottom border-white border-opacity-25">
                                            <img src="assets/imgs/template/icons/pen-w.svg" alt="AstraX" />
                                        </div>
                                    </div>
                                    <button data-text="submit" className="btn-change-text btn-white rounded-4 mt-4 overflow-hidden" type="submit" aria-label="submit">
                                        <span>submit</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <g clipPath="url(#clip0_1329_2074)">
                                                <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#292929" />
                                            </g>
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
