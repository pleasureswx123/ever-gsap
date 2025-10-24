import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    quote: "EverMem 将我们的 AI 导师变成了真正的学习伙伴 - 跟踪每个学生在整个平台和工具中的困难、优势和学习风格。",
    author: "张伟",
    role: "联合创始人",
    company: "智学教育",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
  },
  {
    quote: "使用 EverMem 后,我们的 token 成本降低了 40%,同时提供了更好的个性化体验。只用了一个周末就完成了集成。",
    author: "李娜",
    role: "CTO",
    company: "在线课堂",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
  },
  {
    quote: "EverCall 帮助我们将个性化恢复支持扩展到 80,000 多名用户,同时保持高质量的对话体验。",
    author: "王强",
    role: "CEO",
    company: "健康助手",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
  },
  {
    quote: "EverCall 解决了大语言模型角色扮演时的出戏问题,让我们的数字人真正拥有了人设和情感,用户粘性显著提升。",
    author: "刘芳",
    role: "产品经理",
    company: "智能客服",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=4",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-8 relative w-full min-h-dvh flex items-center grayscale">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.12, 0.23, 0.5, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            来自客户的声音
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            EverAI 帮助开发者和企业降低成本并增强 AI 能力
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: [0.12, 0.23, 0.5, 1] }}
            >
              <Card className="p-10 h-full">
                <Quote className="w-8 h-8 text-indigo-400 mb-6" />
                <p className="text-base text-gray-300 mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full bg-gray-800"
                  />
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-8">被来自以下公司的 50,000+ 开发者使用</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50">
            {["Google", "Microsoft", "Amazon", "Meta", "Apple", "Tesla"].map((company) => (
              <div key={company} className="text-2xl font-bold text-gray-600">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

