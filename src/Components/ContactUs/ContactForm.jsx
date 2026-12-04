import { useState } from "react";
import emailjs from "@emailjs/browser";
import { handleCall, handleOpenMail } from "../../utils";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    description: "",
  });
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.description
    ) {
      setStatus("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setStatus("Email service is not configured. Please contact admin.");
        setIsLoading(false);
        return;
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.description,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", description: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-bg flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 md:px-8 text-text-primary">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            id="ContactMe"
            className="text-4xl font-extrabold text-accent mb-4"
          >
            Get In Touch
          </h1>
          <p className="text-text-secondary text-lg">
            Have a question or want to work together? I&apos;d love to hear from you.
          </p>
        </div>

        {/* Quick Contact Options */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-text-primary mb-4 text-center">
            Quick Contact
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4">
            {/* Email */}
            <button
              type="button"
              onClick={handleOpenMail}
              className="group cursor-pointer flex items-center bg-card-bg hover:bg-accent/10 p-4 rounded-2xl w-full sm:w-auto min-w-0 justify-center gap-3 sm:gap-4 border border-border-custom hover:border-accent/40 shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-left"
            >
              <FaEnvelope className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-200 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-text-secondary font-medium">
                  Email
                </span>
                <span className="text-sm sm:text-base text-text-primary font-bold group-hover:text-accent transition-colors duration-200 break-all">
                  nilesh.document1@gmail.com
                </span>
              </div>
            </button>
            {/* Phone */}
            <button
              type="button"
              onClick={handleCall}
              className="group cursor-pointer flex items-center bg-card-bg hover:bg-accent/10 p-4 rounded-2xl w-full sm:w-auto min-w-0 justify-center gap-3 sm:gap-4 border border-border-custom hover:border-accent/40 shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-left"
            >
              <FaPhoneAlt className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-200 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-text-secondary font-medium">
                  Phone
                </span>
                <span className="text-sm sm:text-base text-text-primary font-bold group-hover:text-accent transition-colors duration-200">
                  (+91) 9911148122
                </span>
              </div>
            </button>
          </div>
          <div className="text-center mt-4">
            <p className="text-text-secondary text-sm">
              Or fill out the form below for detailed inquiries
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card-bg border border-border-custom rounded-3xl shadow-xs overflow-hidden">
          <form onSubmit={handleSubmit} className="p-5 sm:p-8">
            <div className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-bg border border-border-custom rounded-xl text-text-primary placeholder-text-secondary/40 focus:outline-hidden focus:ring-2 focus:ring-accent/40 transition-all"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-bg border border-border-custom rounded-xl text-text-primary placeholder-text-secondary/40 focus:outline-hidden focus:ring-2 focus:ring-accent/40 transition-all"
                  required
                />
              </div>

              {/* Subject Field */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 bg-bg border border-border-custom rounded-xl text-text-primary placeholder-text-secondary/40 focus:outline-hidden focus:ring-2 focus:ring-accent/40 transition-all"
                  required
                />
              </div>

              {/* Description Field */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell me more about your project..."
                  rows="6"
                  className="w-full px-4 py-3 bg-bg border border-border-custom rounded-xl text-text-primary placeholder-text-secondary/40 focus:outline-hidden focus:ring-2 focus:ring-accent/40 resize-vertical transition-all"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent text-white font-bold py-4 px-6 rounded-xl shadow-xs hover:bg-accent-hover hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-accent/40 disabled:opacity-50 cursor-pointer transition-all"
              >
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>

          {/* Status Message */}
          {status && (
            <div
              className={`mx-5 sm:mx-8 mb-6 sm:mb-8 p-4 rounded-xl text-sm font-medium ${
                status.includes("successfully")
                  ? "bg-green-100 border border-green-300 text-green-800 dark:bg-green-950/20 dark:border-green-800 dark:text-green-200"
                  : "bg-red-100 border border-red-300 text-red-800 dark:bg-red-950/20 dark:border-red-800 dark:text-red-200"
              }`}
            >
              {status}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-card-bg/50 px-8 py-4 border-t border-border-custom mt-6 rounded-2xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-text-secondary">
            <span>Your information is secure and never shared</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Encrypted
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
