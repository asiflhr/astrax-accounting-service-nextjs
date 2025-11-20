import Link from "next/link";

export default function Footer() {
    return (
        <>
            {/* Footer */}
            <footer>
                <div className="section-footer-9 position-relative bg-primary overflow-hidden">
                    <div className="container-fluid">
                        <div className="container position-relative z-2">
                            <div className="row d-flex justify-content-between border-bottom py-5 g-4 border-opacity-10 border-white">
                                <div className="col-lg-6 d-flex gap-2">
                                    <svg className="mt-1" xmlns="http://www.w3.org/2000/svg" width={22} height={30} viewBox="0 0 22 30" fill="none">
                                        <g clipPath="url(#clip0_383_683)">
                                            <path
                                                d="M2.59337 30H19.4072C20.798 30 21.9293 28.8172 21.9293 27.3633V8.78906H16.0445C14.6537 8.78906 13.5224 7.60629 13.5224 6.15234V0H2.59337C1.20264 0 0.0712891 1.18277 0.0712891 2.63672V27.3633C0.0712891 28.8172 1.20264 30 2.59337 30ZM5.95614 12.3633H16.0445C16.5091 12.3633 16.8851 12.7564 16.8851 13.2422C16.8851 13.728 16.5091 14.1211 16.0445 14.1211H5.95614C5.49146 14.1211 5.11545 13.728 5.11545 13.2422C5.11545 12.7564 5.49146 12.3633 5.95614 12.3633ZM5.95614 15.8789H16.0445C16.5091 15.8789 16.8851 16.272 16.8851 16.7578C16.8851 17.2436 16.5091 17.6367 16.0445 17.6367H5.95614C5.49146 17.6367 5.11545 17.2436 5.11545 16.7578C5.11545 16.272 5.49146 15.8789 5.95614 15.8789ZM5.95614 19.3945H16.0445C16.5091 19.3945 16.8851 19.7876 16.8851 20.2734C16.8851 20.7592 16.5091 21.1523 16.0445 21.1523H5.95614C5.49146 21.1523 5.11545 20.7592 5.11545 20.2734C5.11545 19.7876 5.49146 19.3945 5.95614 19.3945ZM5.95614 22.9102H12.6817C13.1464 22.9102 13.5224 23.3033 13.5224 23.7891C13.5224 24.2749 13.1464 24.668 12.6817 24.668H5.95614C5.49146 24.668 5.11545 24.2749 5.11545 23.7891C5.11545 23.3033 5.49146 22.9102 5.95614 22.9102Z"
                                                fill="#ECAB23"
                                            />
                                            <path d="M16.0438 7.03116H21.4361L15.2031 0.514893V6.15226C15.2031 6.63718 15.58 7.03116 16.0438 7.03116Z" fill="#ECAB23" />
                                        </g>
                                    </svg>
                                    <h5 className="text-white mb-0">Subscribe to newsletter</h5>
                                </div>
                                <div className="col-lg-5 ms-auto">
                                    <form className="input-group position-relative">
                                        <input type="text" className="form-control email-2 rounded-start-pill bg-white bg-opacity-25 border-0" name="name" placeholder="Business email" />
                                        <div className="border-0 rounded-end-pill bg-white bg-opacity-25 ms-0">
                                            <button data-text="subscribe" aria-label="subscribe" className="btn-change-text btn-yellow h-100 rounded-pill" type="submit">
                                                <span>subscribe</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_964_1433)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#292929" />
                                                    </g>
                                                </svg>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="pt-120">
                                <div className="row pb-110">
                                    <div className="col-lg-4 col-12">
                                        <Link href="/" className="d-flex align-items-center gap-2 d-inline-flex">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                                <g>
                                                    <path className="fill-white" d="M24.5043 9.79724L22.7082 18.3981L35.2929 17.1948L37.1117 7.00605L24.5043 9.79724Z" />
                                                    <path className="fill-white" d="M31.9171 17.6837L23.2697 20.6189L30.6333 30.3865L40.723 26.6545L31.9171 17.6837Z" />
                                                    <path className="fill-white" d="M28.4204 27.86L21.4605 22.2312L16.332 33.3249L24.7296 39.7347L28.4204 27.86Z" />
                                                    <path className="fill-white" d="M17.5913 29.998L19.1912 21.3633L6.63465 22.8288L5.04812 33.0511L17.5913 29.998Z" />
                                                    <path className="fill-white" d="M10.2917 22.1777L18.8717 19.0632L11.2859 9.45346L1.28177 13.3945L10.2917 22.1777Z" />
                                                    <path className="fill-white" d="M13.7243 12.2243L20.8121 17.7054L25.6875 6.50938L17.1442 0.277556L13.7243 12.2243Z" />
                                                </g>
                                            </svg>
                                            <h5 className="mb-0 text-white">Astrax</h5>
                                        </Link>
                                        <p className="text-white opacity-50 py-3">
                                            Astrax embarks on a journey of <br />
                                            learning &amp; skill-building today.
                                        </p>
                                        <Link href="#" className="d-flex gap-2">
                                            <div>
                                                <svg className="fill-yellow" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.0604 4.86069C9.3408 1.58029 14.6594 1.58029 17.9398 4.86069C21.2202 8.1411 21.2202 13.4597 17.9398 16.7401L12.0001 22.6798L6.0604 16.7401C2.78 13.4597 2.78 8.1411 6.0604 4.86069ZM12.0001 13.2004C13.3256 13.2004 14.4001 12.1259 14.4001 10.8004C14.4001 9.47491 13.3256 8.40039 12.0001 8.40039C10.6746 8.40039 9.6001 9.47491 9.6001 10.8004C9.6001 12.1259 10.6746 13.2004 12.0001 13.2004Z" fill="white" />
                                                </svg>
                                            </div>
                                            <p className="text-white">
                                                123 Main Street, Springfield, <br />
                                                Illinois, 62701, USA
                                            </p>
                                        </Link>
                                        <Link href="#" className="d-flex gap-2">
                                            <div>
                                                <svg className="fill-yellow" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                                    <path d="M2.4039 7.06105L11.9998 11.859L21.5959 7.06099C21.5235 5.80056 20.4785 4.80078 19.1999 4.80078H4.7999C3.52132 4.80078 2.47626 5.8006 2.4039 7.06105Z" fill="white" />
                                                    <path d="M21.5999 9.74227L11.9998 14.5423L2.3999 9.74233V16.8008C2.3999 18.1263 3.47442 19.2008 4.7999 19.2008H19.1999C20.5254 19.2008 21.5999 18.1263 21.5999 16.8008V9.74227Z" fill="white" />
                                                </svg>
                                            </div>
                                            <p className="text-white">support@astrax.com</p>
                                        </Link>
                                    </div>
                                    <div className="col-lg-8 mt-lg-0 mt-8">
                                        <div className="row">
                                            <div className="col-lg-4 col-md-4 col-6">
                                                <h6 className="pb-3 text-white">Company</h6>
                                                <div className="d-flex flex-column align-items-start">
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">About</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Features</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Works</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Career</p>
                                                    </Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-4 col-6">
                                                <h6 className="pb-3 text-white">Help</h6>
                                                <div className="d-flex flex-column align-items-start">
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Customer Support</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Delivery Details</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Term &amp; Condition</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Privacy Policy</p>
                                                    </Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-4 col-6 mt-md-0 mt-5">
                                                <h6 className="pb-3 text-white">Resources</h6>
                                                <div className="d-flex flex-column align-items-start">
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Design Kit</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Development Tutorial</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">How to - Blog</p>
                                                    </Link>
                                                    <Link href="#">
                                                        <p className="hover-effect-1 text-white opacity-75">Youtube Playlist</p>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center py-4 d-flex align-items-center justify-content-center flex-wrap border-top border-yellow">
                                <p className="text-white opacity-50 mb-0">Copyright &amp; design by</p>
                                <Link href="#" className="text-white">
                                    <span className="text-white opacity-100 fw-medium">&nbsp; ©Alithemes &nbsp;</span>
                                </Link>
                                <p className="text-white opacity-50 mb-0">2025, All Rights Reserved</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
