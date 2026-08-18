// Centralized Portfolio Data for easy customization by Ahmet
export const profileData = {
  name: "Ahmet CANKURT",
  title: "Full-Stack Web Developer",
  subtitle: "Kullanıcı odaklı, modern ve yüksek performanslı web uygulamaları geliştiriyorum.",
  bio: "4 yılı aşkın süredir React, Node.js ve modern web teknolojileri kullanarak kullanıcı dostu, yüksek performanslı ve ölçeklenebilir web uygulamaları geliştiriyorum. Temiz kod prensiplerine sadık kalarak, projelerde optimum ve estetik çözümler üretmeye odaklanıyorum.",
  avatar: "/avatar.png",
  web3formsKey: "fa100b33-fe3d-4776-a1cc-0eeb6016561c", // web3forms.com adresinden ücretsiz alacağınız anahtarı buraya yapıştırın
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "mailto:myahmetcankurt@gmail.com"
  }
};

export const skillsData = {
  frontend: [
    { name: "React", level: "Senior", color: "from-cyan-400 to-blue-500" },
    { name: "Tailwind CSS", level: "Expert", color: "from-sky-400 to-teal-500" },
    { name: "JavaScript (ES6+)", level: "Senior", color: "from-yellow-400 to-amber-500" },
    { name: "TypeScript", level: "Advanced", color: "from-blue-500 to-indigo-600" },
    { name: "Next.js", level: "Advanced", color: "from-gray-700 to-black" },
    { name: "Redux / Zustand", level: "Advanced", color: "from-purple-500 to-indigo-500" }
  ],
  backend: [
    { name: "Node.js", level: "Advanced", color: "from-green-400 to-emerald-600" },
    { name: "Express.js", level: "Advanced", color: "from-gray-500 to-gray-700" },
    { name: "MongoDB", level: "Intermediate", color: "from-emerald-500 to-green-700" },
    { name: "PostgreSQL", level: "Advanced", color: "from-blue-600 to-cyan-700" },
    { name: "REST APIs / GraphQL", level: "Senior", color: "from-pink-500 to-rose-600" },
    { name: "Git & Docker", level: "Advanced", color: "from-orange-500 to-red-600" }
  ]
};

export const projectsData = [
  {
    id: 1,
    title: "Coin Sweeper",
    description: "Kullanıcıların dinamik mekaniklerle coin topladığı, modern UI/UX trendlerine uygun, eğlenceli ve etkileşimli bir web tabanlı oyun projesi.",
    image: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "HTML5 Canvas", "Tailwind CSS", "Web Audio API"],
    demoLink: "https://ahmetcankurt.github.io/coin-sweeper/",
    codeLink: "https://ahmetcankurt.github.io/coin-sweeper/",
    isPrivate: true
  },
  {
    id: 2,
    title: "Antalya Hayır Lokmacısı",
    description: "Antalya ve çevresi için lokma dağıtım organizasyon hizmeti sunan, kullanıcıların kolayca sipariş, konum ve bilgi alabileceği modern kurumsal web sitesi.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Nodemailer"],
    demoLink: "https://antalyahayirlokmacisi.com/",
    codeLink: "https://github.com/example/hayir-lokmacisi",
    isPrivate: true
  },
  {
    id: 3,
    title: "React JS ile El Yazısı Tanıma",
    description: "HTML5 Canvas API kullanılarak ekrana çizilen el yazılarını anlık olarak analiz edip tanıyan inovatif React uygulaması.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Canvas API", "TensorFlow.js", "Tailwind CSS"],
    demoLink: "https://ahmetcankurt.github.io/draw-predict/",
    codeLink: "https://github.com/example/handwriting-recognition",
    isPrivate: true
  },
  {
    id: 4,
    title: "Softalya Havayolu Projesi",
    description: "Uçuş emniyeti ve operasyonel verimlilik kriterlerini dijitalleştiren, yüksek veri akışına sahip kokpit ve operasyon paneli arayüz çalışması.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Recharts", "Tailwind CSS", "WebSockets"],
    demoLink: "https://example.com/demo4",
    codeLink: "https://github.com/example/airline-dashboard",
    isPrivate: true
  },
  {
    id: 5,
    title: "PiSoft Otomasyon",
    description: "İşletme yönetim süreçlerini kolaylaştırmak adına tasarlanmış, geniş raporlama modüllerine sahip SaaS tabanlı web otomasyon sistemi.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Express", "PostgreSQL"],
    demoLink: "https://example.com/demo5",
    codeLink: "https://github.com/example/pisoft-automation",
    isPrivate: true
  },
  {
    id: 6,
    title: "React JS Web Sitesi Tasarımı",
    description: "Göz yormayan, minimalist hatlara sahip, tamamen bileşen (component) odaklı geliştirilmiş responsive portfolyo ve kurumsal web arayüzü.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    demoLink: "https://example.com/demo6",
    codeLink: "https://github.com/example/react-minimalist-portfolio",
    isPrivate: true
  }
];
