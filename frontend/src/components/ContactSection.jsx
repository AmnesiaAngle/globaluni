import { useState } from "react";
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess("✅ Message sent successfully!");
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setSuccess("❌ Failed to send message");
      }
    } catch (err) {
      setSuccess("❌ Server error");
    }

    setLoading(false);
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        {/* LEFT SIDE */}
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 text-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-4">
            <span className="text-indigo-300">Contact</span> Information
          </h2>

          <p className="text-indigo-100 mb-6">
            Have questions? Reach out and we’ll help you find the perfect
            university.
          </p>

          <div className="space-y-5 border-t border-white/10 pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 text-indigo-300" size={20} />
              <p className="text-sm text-indigo-100">
                GlobalUni Office <br />
                AADL 1063 Logement, Oran, Algeria
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-indigo-300" size={20} />
              <p className="text-sm text-indigo-100">
                +213 791 975 024 24/7 Support Available
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-indigo-300" size={20} />
              <p className="text-sm text-indigo-100">coldblf@gmail.com</p>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 font-semibold text-indigo-200">Follow Us</p>

            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-indigo-400 hover:text-black transition cursor-pointer"
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-2 text-slate-800">
            <span className="border-l-4 border-indigo-500 pl-3 mr-2">
              Get In
            </span>
            Touch
          </h2>

          <p className="text-slate-500 mb-8 text-sm">
            Send us a message and we’ll respond quickly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
              />

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
              />
            </div>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="5"
              required
              className="w-full border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2 resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-md transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && <p className="text-sm mt-2 text-gray-600">{success}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
