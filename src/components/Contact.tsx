import { useState, type FormEvent, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error('Email service is not configured yet. Please email me directly!');
      setLoading(false);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey)
      .then(() => {
        toast.success("Message sent successfully! I'll get back to you soon.");
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to send message. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto mb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Get In Touch</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl text-lg">
            I am currently exploring new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex items-center gap-6 group hover:border-slate-700 transition-colors backdrop-blur-sm">
              <div className="p-4 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                <Mail className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Email</h4>
                <a href="mailto:ullendulaharshavardhan@gmail.com" className="text-slate-100 font-medium hover:text-blue-400 transition-colors">
                  ullendulaharshavardhan<br className="hidden md:block lg:hidden" />@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex items-center gap-6 group hover:border-slate-700 transition-colors backdrop-blur-sm">
              <div className="p-4 bg-purple-500/10 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                <MapPin className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Location</h4>
                <p className="text-slate-100 font-medium">
                  Hyderabad, Telangana <br /> India
                </p>
              </div>
            </div>

            <div className="pt-6 flex items-center gap-6">
              <a href="https://github.com/Harsha140705" target="_blank" rel="noreferrer" className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all hover:-translate-y-1">
                <FaGithub className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/harshaullendula" target="_blank" rel="noreferrer" className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all hover:-translate-y-1">
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 p-8 md:p-10 rounded-2xl backdrop-blur-sm shadow-xl relative overflow-hidden">
            <h3 className="text-2xl font-bold text-white mb-8">Send me a message</h3>
            
            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                  <input type="text" id="name" name="user_name" required className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                  <input type="email" id="email" name="user_email" required className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                <input type="text" id="subject" name="subject" required className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors" placeholder="Opportunity for Full-Stack Role" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea id="message" name="message" required rows={5} className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors resize-none" placeholder="Hello Harsha, I'd like to discuss..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-bold rounded-lg transition-all border border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.3)] disabled:cursor-not-allowed group"
              >
                {loading ? 'Sending...' : 'Send Message'}
                {!loading && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
