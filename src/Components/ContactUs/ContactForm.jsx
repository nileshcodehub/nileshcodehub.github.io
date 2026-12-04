import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import userProfile from "../../constant/constant.jsx";
import { handleCall, handleOpenMail } from "../../utils";

const INITIAL_FORM = { name: "", email: "", subject: "", description: "" };

const FORM_FIELDS = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
  { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
  { id: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
  {
    id: "description",
    label: "Message",
    type: "textarea",
    placeholder: "Tell me more about your project...",
  },
];

const inputClass =
  "w-full px-4 py-3 bg-bg border border-border-custom rounded-xl text-text-primary placeholder-text-secondary/40 focus:outline-hidden focus:ring-2 focus:ring-accent/40 transition-all";

function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { email, phoneDisplay, phone } = userProfile.profileLinks || {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");

    if (!formData.name || !formData.email || !formData.subject || !formData.description) {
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
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.description,
        },
        publicKey
      );

      setStatus("Message sent successfully! I'll get back to you soon.");
      setFormData(INITIAL_FORM);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const quickContacts = [
    email && {
      key: "email",
      label: "Email",
      value: email,
      onClick: handleOpenMail,
      icon: (
        <FaEnvelope className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-200 shrink-0" />
      ),
      breakAll: true,
    },
    (phoneDisplay || phone) && {
      key: "phone",
      label: "Phone",
      value: phoneDisplay || phone,
      onClick: handleCall,
      icon: (
        <FaPhoneAlt className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-200 shrink-0" />
      ),
      breakAll: false,
    },
  ].filter(Boolean);

  return (
    <section
      id="ContactMe"
      className="bg-bg flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 md:px-8 text-text-primary"
    >
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-accent mb-4">Get In Touch</h1>
          <p className="text-text-secondary text-lg">
            Have a question or want to work together? I&apos;d love to hear from you.
          </p>
        </div>

        {/* Quick Contact Options */}
        {quickContacts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text-primary mb-4 text-center">Quick Contact</h2>
            <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4">
              {quickContacts.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className="group cursor-pointer flex items-center bg-card-bg hover:bg-accent/10 p-4 rounded-2xl w-full sm:w-auto min-w-0 justify-center gap-3 sm:gap-4 border border-border-custom hover:border-accent/40 shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-left"
                >
                  {item.icon}
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs text-text-secondary font-medium">{item.label}</span>
                    <span
                      className={`text-sm sm:text-base text-text-primary font-bold group-hover:text-accent transition-colors duration-200 ${
                        item.breakAll ? "break-all" : ""
                      }`}
                    >
                      {item.value}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="text-center mt-4">
              <p className="text-text-secondary text-sm">
                Or fill out the form below for detailed inquiries
              </p>
            </div>
          </div>
        )}

        {/* Contact Form */}
        <div className="bg-card-bg border border-border-custom rounded-3xl shadow-xs overflow-hidden">
          <form onSubmit={handleSubmit} className="p-5 sm:p-8">
            <div className="space-y-6">
              {FORM_FIELDS.map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-bold text-text-primary mb-2"
                  >
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      rows="6"
                      className={`${inputClass} resize-vertical`}
                      required
                    />
                  ) : (
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={inputClass}
                      required
                    />
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent text-white font-bold py-4 px-6 rounded-xl shadow-xs hover:bg-accent-hover hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-accent/40 disabled:opacity-50 cursor-pointer transition-all"
              >
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>

          {status && (
            <div
              role="status"
              aria-live="polite"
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
    </section>
  );
}

export default ContactForm;
