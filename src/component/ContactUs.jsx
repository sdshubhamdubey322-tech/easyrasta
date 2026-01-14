import React from "react";
import { Mail, Phone, Facebook, Twitter, Instagram } from "lucide-react";
import Header from "./Header";

const ContactUs = () => {
  return (
    <div>
        <Header/>
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Contact <span className="text-orange-500">Easy Rasta</span>
            </h1>
            <p className="text-gray-600">
              Have questions or need support? We’re here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div className="bg-white p-8 rounded-xl shadow">
              <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>

              {/* Support Email */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-lg flex items-center justify-center">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Support Email</p>
                  <p className="font-medium text-gray-800">
                    support@easyrasta.com
                  </p>
                </div>
              </div>

              {/* Phone (optional) */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-lg flex items-center justify-center">
                  <Phone />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contact Number</p>
                  <p className="font-medium text-gray-800">+91 90000 00000</p>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <p className="text-sm text-gray-500 mb-4">
                  Follow us on social media
                </p>
                <div className="flex gap-4">
                  <a className="social-btn">
                    <Facebook />
                  </a>
                  <a className="social-btn">
                    <Twitter />
                  </a>
                  <a className="social-btn">
                    <Instagram />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow">
              <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>

              <form className="space-y-8 items-center">
                <div className="  items-center">
                  <label className="form-label m-8">Your Name:</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="form-input h-10"
                  />
                </div>

                <div>
                  <label className="form-label m-5">Email Address:</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="form-input h-10"
                  />
                </div>

                <div>
                  <label className="form-label"></label>
                  <textarea
                    rows="5"
                    placeholder="Write your message"
                    className="form-input h-20 w-100 resize-none"
                  ></textarea>
                </div>

                <button
                  type="button"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default ContactUs;
