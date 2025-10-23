import { Link, Outlet } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  产品: [
    { name: "EverCall", href: "/evercall" },
    { name: "EverMem", href: "/evermem" },
    { name: "定价", href: "/pricing" },
  ],
  资源: [
    { name: "文档", href: "/docs" },
    { name: "博客", href: "/blog" },
    { name: "案例研究", href: "/case-studies" },
    { name: "API 参考", href: "/api" },
  ],
  使用场景: [
    { name: "客户服务", href: "/usecases/customer-support" },
    { name: "教育培训", href: "/usecases/education" },
    { name: "医疗健康", href: "/usecases/healthcare" },
    { name: "电子商务", href: "/usecases/ecommerce" },
  ],
  公司: [
    { name: "关于我们", href: "/about" },
    { name: "联系我们", href: "/contact" },
    { name: "隐私政策", href: "/privacy" },
    { name: "服务条款", href: "/terms" },
  ],
};

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="w-full max-w-7xl mx-auto bg-black/50 border-t border-gray-800">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <div className="relative">
                <img
                  src="/images/ever/logo.png"
                  alt="EverAI"
                  width={120}
                  height={40}
                  className="h-6 w-auto"
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              为您的 AI 应用提供强大的对话和记忆能力
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © 2025 EverAI. 保留所有权利。
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
              隐私政策
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
              服务条款
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
              Cookie 政策
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

