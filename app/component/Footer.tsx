"use client"
import Link from "next/link";
import Image from "next/image";

import "../globals.css";

const Footer = () => {
  return (
    <>
      <hr className="border-gray-200 sm:mx-auto dark:border-gray-700 py-2" />
      <footer className="bg-white">
        <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">


          <div className="md:flex md:justify-between">
            <div className="mb-6 md:mb-0">
              <Link href="/" className="flex justify-start">
                {/* <Image
                  src="/assets/logo.png"
                  alt="logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto mr-3 flex justify-start"
                />*/}

                 <p className="text-4xl font-bold text-indigo-600">
                MindMosaic.
              </p>
              </Link> 
             
            </div>

            <div className="container mx-auto p-4">
              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h2 className="mb-4 text-sm font-semibold text-gray-900 uppercase">Contact Us</h2>
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-center text-sm text-black font-semibold">
                      <Image
                        src="/assets/location.png"
                        alt="location"
                        width={16}
                        height={14}
                        className="mr-2"
                      />
                      <p>Bruche, Warrington, England, UK</p>
                    </div>

                    <div className="flex items-center text-sm hover:text-gray-300 text-black font-semibold">
                      <Image
                        src="/assets/mail.png"
                        alt="mail"
                        width={16}
                        height={14}
                        className="mr-2"
                      />
                      <a href="mailto:nick@themindmosaic.com">nick@themindmosaic<span>.com</span></a>
                    </div>

                    <Link
                      href="https://wa.me/message/LBGOR7HIIXZPO1"
                      className="flex items-center text-sm hover:text-gray-300 text-black font-semibold"
                    >
                      <Image
                        src="/assets/whatsapp.png"
                        alt="whatsapp"
                        width={16}
                        height={14}
                        className="mr-2"
                      />
                      <p>+44 330-828-5951</p>
                    </Link>
                  </div>
                </div>

                <div>
                  <h2 className="mb-3.5 text-sm font-semibold text-gray-900 uppercase">Policies</h2>
                  <ul className="text-gray-500 font-medium">
                    <li>
                      <Link
                        href="/privacy_and_policy"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/refund_policy"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Refund Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/cancellation_policy"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Cancellation Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/tc"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Terms and Condition
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="mb-3.5 text-sm font-semibold text-black uppercase">Quick Links</h2>
                  <ul className="text-gray-500 font-medium">
                    <li>
                      <Link
                        href="/blog"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Blog
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contact"
                        className="text-sm hover:text-gray-300 text-black font-semibold"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>


          <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
          <div className="sm:flex sm:items-center sm:justify-between dark:text-gray-400">
            <span className="text-sm sm:text-center">
              © 2024{" "}
              <Link href="/" className="hover:text-red-500">
                MindMosaic!™
              </Link>
              . All Rights Reserved.
            </span>
            <div className="flex mt-4 space-x-5 sm:justify-center sm:mt-0">
              {/* <Link
                href="https://www.instagram.com/mindmosaic.mm?igsh=MWphbzVnZ2FrN2IybA=="
                className="text-Name hover:text-gray-900 dark:hover:text-white"
              >
                <Image
                  src="/assets/instagram.png"
                  alt="instagram"
                  width={28}
                  height={27}
                  className="flex mt-[-12px]"
                />
                <span className="sr-only">Instagram page</span>
              </Link> */}

              <Link
                href="http://wa.me/443308225961"
                className="text-gray-500 hover:text-gray-900 dark:hover:text-red-600"
              >
                <Image
                  src="/assets/whatsapp.png"
                  alt="whatsapp"
                  width={28}
                  height={27}
                  className="flex mt-[-12px]"
                />
                <span className="sr-only">Whatsapp</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
