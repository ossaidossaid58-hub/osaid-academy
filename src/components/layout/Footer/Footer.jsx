import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Send,
  Youtube,
  ArrowUpRight,
} from "lucide-react";

const links = {
  platform: [
    "الكورسات",
    "البرامج",
    "الكتب",
    "الأدوات",
  ],

  company: [
    "من نحن",
    "المدونة",
    "الأسئلة الشائعة",
    "تواصل معنا",
  ],

  support: [
    "سياسة الخصوصية",
    "الشروط والأحكام",
    "الدعم الفني",
    "الإبلاغ عن مشكلة",
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#040611]">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[120px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-16 lg:grid-cols-5">

          {/* Logo */}

          <div className="lg:col-span-2">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600">

                <GraduationCap
                  className="text-white"
                  size={34}
                />

              </div>

              <div>

                <h2 className="text-2xl font-black text-white">

                  Engineering Hub

                </h2>

                <p className="text-cyan-300">

                  Learn • Build • Grow

                </p>

              </div>

            </div>

            <p className="mt-8 max-w-md leading-8 text-slate-400">

              منصة تعليمية هندسية متكاملة توفر الكورسات والبرامج
              والأدوات والمشاريع العملية في مكان واحد.

            </p>

            {/* Contact */}

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">

                <Mail
                  size={18}
                  className="text-cyan-400"
                />

                <span className="text-slate-300">

                  info@engineeringhub.com

                </span>

              </div>

              <div className="flex items-center gap-4">

                <Phone
                  size={18}
                  className="text-cyan-400"
                />

                <span className="text-slate-300">

                  +964 XXX XXX XXXX

                </span>

              </div>

              <div className="flex items-center gap-4">

                <MapPin
                  size={18}
                  className="text-cyan-400"
                />

                <span className="text-slate-300">

                  Iraq

                </span>

              </div>

            </div>

          </div>

          {/* Platform */}

          <div>

            <h3 className="mb-7 text-xl font-bold text-white">

              المنصة

            </h3>

            <div className="space-y-4">

              {links.platform.map((item) => (

                <button
                  key={item}
                  className="flex items-center gap-2 text-slate-400 transition hover:text-cyan-300"
                >

                  {item}

                  <ArrowUpRight size={15} />

                </button>

              ))}

            </div>

          </div>

          {/* Company */}

          <div>

            <h3 className="mb-7 text-xl font-bold text-white">

              الشركة

            </h3>

            <div className="space-y-4">

              {links.company.map((item) => (

                <button
                  key={item}
                  className="flex items-center gap-2 text-slate-400 transition hover:text-cyan-300"
                >

                  {item}

                  <ArrowUpRight size={15} />

                </button>

              ))}

            </div>

          </div>

          {/* Support */}

          <div>

            <h3 className="mb-7 text-xl font-bold text-white">

              الدعم

            </h3>

            <div className="space-y-4">

              {links.support.map((item) => (

                <button
                  key={item}
                  className="flex items-center gap-2 text-slate-400 transition hover:text-cyan-300"
                >

                  {item}

                  <ArrowUpRight size={15} />

                </button>

              ))}

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-10 lg:flex-row">

          <p className="text-slate-500">

            © 2026 Engineering Hub. All Rights Reserved.

          </p>

          <div className="flex gap-4">

            {[Facebook, Instagram, Youtube, Send].map((Icon, index) => (

              <button
                key={index}
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  text-slate-300
                  transition
                  hover:border-cyan-400/30
                  hover:text-cyan-300
                "
              >

                <Icon size={18} />

              </button>

            ))}

          </div>

        </div>

      </div>

    </footer>
  );
}