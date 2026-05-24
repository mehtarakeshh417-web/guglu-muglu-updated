import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Guglu Muglu" },
      { name: "description", content: "Get in touch with the Guglu Muglu team. We love hearing from our families." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div>
      <section className="pt-20 pb-12 mx-auto max-w-7xl px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary font-medium mb-3">Say hello</p>
          <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter">
            Let's <em className="text-gradient not-italic">chat</em>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Questions about sizing, custom orders, or just want to share photos of your little one in Guglu? We're all ears.
          </p>
        </motion.div>
      </section>

      <section className="pb-32 mx-auto max-w-6xl px-6 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {[
            { Icon: Mail, t: "Email", d: "info@guglumuglu.in" },
            { Icon: Mail, t: "For any complaints", d: "help@guglumuglu.in" },
            { Icon: Phone, t: "Call us", d: "78887-01655, 6284343809" },
            { Icon: MapPin, t: "Address", d: "132-B, 7th Floor, Gopals Tower, Rajindra Place, New Delhi 110008" },
          ].map(({ Icon, t, d }, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="flex items-start gap-4 p-6 rounded-3xl bg-secondary/50 hover:bg-secondary"
            >
              <div className="h-12 w-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-lg">{t}</p>
                <p className="text-muted-foreground">{d}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-2 bg-background border border-border rounded-[2.5rem] p-8 md:p-12 shadow-soft"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" placeholder="Mia's Mum" />
            <Field label="Email" type="email" placeholder="hello@email.com" />
          </div>
          <Field label="Subject" placeholder="What's this about?" className="mt-5" />
          <div className="mt-5">
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              rows={5}
              placeholder="Tell us everything..."
              className="w-full px-5 py-4 rounded-2xl bg-secondary/40 border border-border focus:border-primary focus:bg-background outline-none transition-colors resize-none"
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold shadow-soft hover:shadow-pop"
          >
            Send message <Send className="h-4 w-4" />
          </motion.button>
        </motion.form>
      </section>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  className = "",
}: {
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-5 py-4 rounded-2xl bg-secondary/40 border border-border focus:border-primary focus:bg-background outline-none transition-colors"
      />
    </div>
  );
}
