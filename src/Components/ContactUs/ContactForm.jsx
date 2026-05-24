import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Send, ShieldCheck, TerminalSquare } from "lucide-react";
import { handleCall, handleOpenMail } from "../../utils";

// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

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

      setStatus("Message sent successfully. I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", description: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="ContactMe"
      className="bg-[#f3f3f3] px-4 py-14 text-[#111] sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={container}
    >
      <motion.div
        className="mb-12 border-b border-[#111] pb-10"
        variants={item}
      >
        <p className="label-mono text-label-mono mb-3 text-[#555]">
          Signal_Channel: Open
        </p>
        <h2 className="font-headline-lg text-headline-lg-mobile uppercase leading-none lg:text-headline-lg">
          Get In Touch.
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#444]">
          Send a project inquiry, collaboration note, or engineering question.
          The form routes directly to the active inbox.
        </p>
      </motion.div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <motion.aside
          className="space-y-5"
          variants={container}
        >
          <ContactAction
            icon={Mail}
            label="Email"
            value="nilesh.document1@gmail.com"
            onClick={handleOpenMail}
            variants={item}
          />
          <ContactAction
            icon={Phone}
            label="Phone"
            value="(+91) 9911148122"
            onClick={handleCall}
            variants={item}
          />

          <motion.div
            className="border-2 border-[#111] bg-[#111] p-5 text-white shadow-[6px_6px_0_#111]"
            variants={item}
          >
            <div className="mb-5 flex items-center gap-3 border-b border-white pb-3">
              <TerminalSquare className="h-5 w-5" />
              <span className="label-mono text-label-mono">
                Contact_Protocol
              </span>
            </div>
            <div className="label-mono text-label-mono space-y-3 text-primary">
              <p>&gt; Response mode: direct</p>
              <p>&gt; Inquiry type: project / role / collaboration</p>
              <p>&gt; Status: monitored</p>
            </div>
          </motion.div>
        </motion.aside>

        <motion.div
          className="border-2 border-[#111] bg-white p-5 shadow-[8px_8px_0_#111] md:p-8"
          variants={item}
        >
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#111] pb-4">
            <div>
              <p className="label-mono text-label-mono mb-2 text-[#666]">
                Transmission_Form
              </p>
              <h3 className="font-headline-md text-headline-md uppercase leading-none">
                Initiate Contact
              </h3>
            </div>
            <ShieldCheck className="h-6 w-6" />
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            variants={container}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Full Name"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                variants={item}
              />
              <Field
                label="Email Address"
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                variants={item}
              />
            </div>

            <Field
              label="Subject"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project inquiry"
              variants={item}
            />

            <motion.div variants={item}>
              <label
                htmlFor="description"
                className="label-mono text-label-mono mb-2 block text-[#555]"
              >
                Message
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell me more about your project..."
                rows="7"
                className="w-full resize-y border border-[#111] bg-[#f3f3f3] px-4 py-3 text-[#111] outline-none placeholder:text-[#777] focus:bg-white focus:ring-2 focus:ring-[#111]"
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="label-mono text-label-mono inline-flex w-full items-center justify-center gap-2 border-2 border-[#111] bg-[#111] px-6 py-4 font-bold uppercase text-white transition-colors hover:bg-white hover:text-[#111] disabled:cursor-not-allowed disabled:opacity-50"
              whileTap={{ x: 3, y: 3 }}
              variants={item}
            >
              {isLoading ? "Sending..." : "Send Message"}
              <Send className="h-4 w-4" />
            </motion.button>
          </motion.form>

          {status && (
            <motion.div
              className={`label-mono text-label-mono mt-6 border p-4 ${
                status.includes("successfully")
                  ? "border-[#111] bg-[#e7f4e7] text-[#163b16]"
                  : "border-[#111] bg-[#f4e7e7] text-[#4b1616]"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {status}
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default ContactForm;

// eslint-disable-next-line no-unused-vars
const ContactAction = ({ icon: Icon, label, value, onClick, variants }) => (
  <motion.button
    type="button"
    onClick={onClick}
    className="group flex w-full items-center gap-4 border-2 border-[#111] bg-white p-5 text-left shadow-[4px_4px_0_#111] transition-colors hover:bg-[#111] hover:text-white"
    variants={variants}
  >
    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-current">
      <Icon className="h-5 w-5" />
    </span>
    <span className="min-w-0">
      <span className="label-mono text-label-mono block text-[#666] group-hover:text-primary">
        {label}
      </span>
      <span className="block truncate font-semibold">{value}</span>
    </span>
  </motion.button>
);

const Field = ({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  variants,
}) => (
  <motion.div variants={variants}>
    <label
      htmlFor={id}
      className="label-mono text-label-mono mb-2 block text-[#555]"
    >
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-[#111] bg-[#f3f3f3] px-4 py-3 text-[#111] outline-none placeholder:text-[#777] focus:bg-white focus:ring-2 focus:ring-[#111]"
      required
    />
  </motion.div>
);
