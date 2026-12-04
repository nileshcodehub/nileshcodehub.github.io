import { useState } from "react";
import emailjs from "@emailjs/browser";
import { handleCall, handleOpenMail } from "../../utils";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { m as Motion } from "framer-motion";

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

  // Variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Motion.div
      className="bg-bg flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 md:px-8 text-text-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Motion.div
        className="w-full max-w-2xl"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header */}
        <Motion.div
          className="text-center mb-8"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            id="ContactMe"
            className="text-4xl font-extrabold text-accent mb-4"
          >
            Get In Touch
          </h1>
          <p className="text-text-secondary text-lg">
            Have a question or want to work together? I'd love to hear from you.
          </p>
        </Motion.div>

        {/* Quick Contact Options */}
        <Motion.div
          className="mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Motion.h2
            className="text-xl font-bold text-text-primary mb-4 text-center"
            variants={itemVariants}
          >
            Quick Contact
          </Motion.h2>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4">
            {/* Email */}
            <Motion.button
              type="button"
              onClick={handleOpenMail}
              className="group cursor-pointer flex items-center bg-card-bg hover:bg-accent/10 p-4 rounded-2xl w-full sm:w-auto min-w-0 justify-center gap-3 sm:gap-4 border border-border-custom hover:border-accent/40 shadow-xs hover:shadow-md transition-all duration-300 text-left"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaEnvelope className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-300 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-text-secondary font-medium">
                  Email
                </span>
                <span className="text-sm sm:text-base text-text-primary font-bold group-hover:text-accent transition-colors duration-200 break-all">
                  nilesh.document1@gmail.com
                </span>
              </div>
            </Motion.button>
            {/* Phone */}
            <Motion.button
              type="button"
              onClick={handleCall}
              className="group cursor-pointer flex items-center bg-card-bg hover:bg-accent/10 p-4 rounded-2xl w-full sm:w-auto min-w-0 justify-center gap-3 sm:gap-4 border border-border-custom hover:border-accent/40 shadow-xs hover:shadow-md transition-all duration-300 text-left"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaPhoneAlt className="text-xl text-accent group-hover:text-accent-hover transition-colors duration-300 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-text-secondary font-medium">
                  Phone
                </span>
                <span className="text-sm sm:text-base text-text-primary font-bold group-hover:text-accent transition-colors duration-200">
                  (+91) 9911148122
                </span>
              </div>
            </Motion.button>
          </div>
          <Motion.div className="text-center mt-4" variants={itemVariants}>
            <p className="text-text-secondary text-sm">
              Or fill out the form below for detailed inquiries
            </p>
          </Motion.div>
        </Motion.div>

        {/* Contact Form */}
        <Motion.div
          className="bg-card-bg border border-border-custom rounded-3xl shadow-xs overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Motion.form
            onSubmit={handleSubmit}
            className="p-5 sm:p-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {/* Name Field */}
              <Motion.div variants={itemVariants}>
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
              </Motion.div>

              {/* Email Field */}
              <Motion.div variants={itemVariants}>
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
              </Motion.div>

              {/* Subject Field */}
              <Motion.div variants={itemVariants}>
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
              </Motion.div>

              {/* Description Field */}
              <Motion.div variants={itemVariants}>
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
              </Motion.div>

              {/* Submit Button */}
              <Motion.button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent text-white font-bold py-4 px-6 rounded-xl shadow-xs hover:bg-accent-hover focus:ring-2 focus:ring-accent/40 disabled:opacity-50 cursor-pointer transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variants={itemVariants}
              >
                {isLoading ? "Sending..." : "Send Message"}
              </Motion.button>
            </div>
          </Motion.form>

          {/* Status Message */}
          {status && (
            <Motion.div
              className={`mx-8 mb-8 p-4 rounded-xl text-sm font-medium ${
                status.includes("successfully")
                  ? "bg-green-100 border border-green-300 text-green-800 dark:bg-green-950/20 dark:border-green-800 dark:text-green-200"
                  : "bg-red-100 border border-red-300 text-red-800 dark:bg-red-950/20 dark:border-red-800 dark:text-red-200"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {status}
            </Motion.div>
          )}
        </Motion.div>

        {/* Footer */}
        <Motion.div
          className="bg-card-bg/50 px-8 py-4 border-t border-border-custom mt-6 rounded-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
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
        </Motion.div>
      </Motion.div>
    </Motion.div>
  );
}

export default ContactForm;
