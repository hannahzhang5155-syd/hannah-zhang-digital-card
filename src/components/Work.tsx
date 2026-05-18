import { businesses } from "../data/content";
import BusinessCard from "./BusinessCard";

export default function Work() {
  return (
    <section id="work" className="section-padding mx-auto max-w-6xl">
      <div className="mb-16 max-w-2xl">
        <p className="section-label mb-4">Business Portfolio</p>
        <h2 className="font-display text-4xl font-medium text-ink md:text-5xl">
          四个业务板块
        </h2>
        <p className="mt-5 text-base leading-relaxed text-stone">
          从牙齿美白服务、半永久饰品、美容教育到商业媒体访谈，
          以真实落地的项目经验连接女性创业与品牌内容。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {businesses.map((business, index) => (
          <BusinessCard
            key={business.id}
            business={business}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
