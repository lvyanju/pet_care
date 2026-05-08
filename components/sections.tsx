import { CurrentYear } from "@/components/current-year";
import { PetIllustration } from "@/components/pet-illustration";
import {
  contactItems,
  galleryItems,
  heroMetrics,
  navLinks,
  pricePlans,
  reviews,
  services,
  storyFeatures,
  timelineSteps
} from "@/lib/content";

type SectionHeadingProps = {
  title: string;
  description: string;
};

function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

export function Header() {
  const visitHours = contactItems.find((item) => item.label === "营业时间")?.value;

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#home" aria-label="泡泡爪宠物洗护店首页">
          <div className="brand-mark">🐾</div>
          <div className="brand-copy">
            <strong>泡泡爪宠物洗护店</strong>
            <span>让洗护变成一次放松的小度假</span>
            {visitHours ? <small className="brand-visit">到店时间 · {visitHours}</small> : null}
          </div>
        </a>
        <nav className="nav" aria-label="页面导航">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={link.isCta ? "nav-cta" : undefined}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow reveal">精品宠物洗护 | 温柔护理 | 透明流程</div>
          <h1 className="reveal delay-1">
            让毛孩子
            <br />
            从脏脏包变成香香云
          </h1>
          <p className="reveal delay-2">
            从基础洗澡、深层护毛到精致造型，泡泡爪用看得见的卫生标准、闻得到的清新味道和摸得到的蓬松手感，让每一次到店都安心又开心。
          </p>
          <div className="hero-actions reveal delay-3">
            <a className="button button-primary" href="#contact">
              预约今日洗护
            </a>
            <a className="button button-secondary" href="#pricing">
              查看套餐价格
            </a>
          </div>
          <div className="hero-metrics reveal delay-4">
            {heroMetrics.map((metric) => (
              <div key={metric.value} className="metric">
                <strong>{metric.value}</strong>
                <span>{metric.description}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-card reveal delay-2" aria-label="宠物洗护视觉展示">
          <div className="tag-row">
            <div className="tag">当日可约</div>
            <div className="tag">犬猫分区护理</div>
          </div>

          <div className="pet-illustration">
            <PetIllustration />
          </div>

          <div className="hero-float float-left">
            <div className="float-icon">✂</div>
            <div>
              <strong>精修毛发</strong>
              <span>梳开打结，线条更干净</span>
            </div>
          </div>

          <div className="hero-float float-right">
            <div className="float-icon">🫧</div>
            <div>
              <strong>低敏洗护</strong>
              <span>按肤质选择护理产品</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services">
      <div className="container">
        <SectionHeading
          title="洗护服务，不止洗干净"
          description="结合犬猫品种、毛量、皮肤状态和情绪反应，安排更适合的护理方式。让门店体验从清洁延伸到舒适、好看和稳定情绪。"
        />

        <div className="services-grid">
          {services.map((service) => (
            <article
              key={service.title}
              className={`service-card reveal${service.delayClass ? ` ${service.delayClass}` : ""}`}
            >
              <div className="icon-wrap" aria-hidden="true">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section id="pricing">
      <div className="container">
        <SectionHeading
          title="透明价格，看得明白"
          description="下面是常见体型参考价。实际费用会根据毛量、打结情况和护理难度做少量浮动，到店前可以先发照片咨询。"
        />

        <div className="pricing-grid">
          {pricePlans.map((plan) => (
            <article
              key={plan.title}
              className={`price-card${plan.featured ? " featured" : ""}`}
            >
              <div className="price-badge">{plan.badge}</div>
              <h3>{plan.title}</h3>
              <p>{plan.description}</p>
              <div className="price">
                <strong>{plan.price}</strong>
                <span>{plan.unit}</span>
              </div>
              <ul className="price-list">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="price-note">{plan.note}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section id="story">
      <div className="container story-grid">
        <div className="feature-panel">
          <h2>更懂宠物情绪的洗护空间</h2>
          <p>
            我们把门店设计成节奏更慢、气味更干净、噪音更可控的护理环境。不是一味追求快，而是让宠物愿意配合，让主人更放心。
          </p>

          <div className="feature-list">
            {storyFeatures.map((feature) => (
              <article key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="story-card">
          <div className="split-card">
            <h3>一次完整洗护通常这样进行</h3>
            <div className="timeline">
              {timelineSteps.map((item) => (
                <div key={item.step} className="timeline-item">
                  <div className="timeline-mark">{item.step}</div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="split-card">
            <h3>门店承诺</h3>
            <p>
              价格提前说清楚，护理方式提前说明，不做模糊加项，不把宠物“流水线处理”。你带来的不是一只编号宠物，而是家里最被宠爱的成员。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section id="gallery">
      <div className="container">
        <SectionHeading
          title="真实毛孩子上镜时刻"
          description="不是图库感模板，而是更接近门店成片气质的真实宠物写真。洗护后的蓬松感、眼神状态和毛发表现，都会直接影响主人对门店专业度的第一印象。"
        />

        <div className="pet-gallery">
          {galleryItems.map((item) => (
            <article
              key={item.title}
              className={`pet-photo-card reveal${item.delayClass ? ` ${item.delayClass}` : ""}`}
            >
              <div className="pet-photo-frame">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews">
      <div className="container">
        <SectionHeading
          title="真实顾客评价"
          description="好看的造型很重要，但更重要的是宠物洗完以后状态轻松、不抗拒再来。很多回头客都是因为这一点留下来的。"
        />

        <div className="review-grid">
          {reviews.map((review) => (
            <article key={review.author} className="review-card">
              <p>{review.quote}</p>
              <div className="review-meta">
                <span>{review.author}</span>
                <span className="stars">★★★★★</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="cta" id="contact">
      <div className="container">
        <div className="cta-shell">
          <div className="cta-grid">
            <div className="cta-copy">
              <h2>把下一次洗护，交给更温柔的门店</h2>
              <p>
                支持微信预约、电话咨询和到店评估。第一次来不知道选哪个套餐也没关系，发宠物照片过来，我们会先帮你判断更适合的护理方式。
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="tel:400-888-2026">
                  电话预约
                </a>
                <a className="button button-secondary" href="mailto:hello@paopaozhao.pet">
                  发送咨询
                </a>
              </div>
            </div>

            <aside className="contact-card">
              <h3>门店信息</h3>
              <ul className="contact-list">
                {contactItems.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    {item.value}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © <CurrentYear /> 泡泡爪宠物洗护店
        </span>
        <span>温柔清洁，认真护理，让每一只毛孩子都舒服发光。</span>
      </div>
    </footer>
  );
}
