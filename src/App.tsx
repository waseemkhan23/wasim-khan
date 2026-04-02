import { useState, useEffect } from 'react';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Facebook, 
  ArrowUpRight, 
  Check, 
  Mail, 
  Phone, 
  MapPin, 
  Globe,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Play,
  Instagram,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Me', href: '#about', hasDropdown: true },
    { name: 'Services', href: '#services', hasDropdown: true },
    { name: 'Projects', href: '#projects' },
    { name: 'Pages', href: '#pages', hasDropdown: true },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-dark font-bold text-xl">E</span>
          </div>
          <span className="text-2xl font-bold tracking-tighter">ETHAN</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
            >
              {link.name}
              {link.hasDropdown && <ChevronDown size={14} />}
            </a>
          ))}
          <button className="bg-primary text-dark px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-white transition-all">
            Get In Touch
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-lighter border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-primary text-dark px-6 py-3 rounded-full font-bold text-center">
                Get In Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-bold tracking-widest text-sm mb-4 block">I'M</span>
          <h1 className="text-5xl lg:text-8xl font-bold leading-[1.1] mb-6">
            Ethan Miller, <br />
            <span className="text-primary">Web Developer</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-lg mb-10">
            I am Ethan Miller, blending web design, SEO, and graphics to create unique digital experiences.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
              <Mail size={20} />
              Hire Me Now
            </button>
            <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-all">
              <Play size={20} fill="currentColor" />
            </button>
          </div>
          
          <div className="mt-16 flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-primary" />
              <span className="text-sm text-gray-400">www.roxthemes.com</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold">Follow Me:</span>
              <div className="flex gap-3">
                <Facebook size={18} className="hover:text-primary cursor-pointer" />
                <Twitter size={18} className="hover:text-primary cursor-pointer" />
                <Linkedin size={18} className="hover:text-primary cursor-pointer" />
                <Instagram size={18} className="hover:text-primary cursor-pointer" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 bg-dark-lighter rounded-3xl overflow-hidden border border-white/10 aspect-square lg:aspect-[4/5]">
            <img 
              src="https://picsum.photos/seed/ethan/800/1000" 
              alt="Ethan Miller" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-0"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-0"></div>
          
          <div className="absolute top-10 right-10 z-20 bg-dark/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 max-w-[200px]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-[10px] font-bold uppercase tracking-wider">Specialized In</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              We are creating digital solutions to promote global brands every day.
            </p>
            <a href="#" className="text-primary text-[10px] font-bold mt-3 inline-flex items-center gap-1">
              Download CV <ArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Ticker */}
      <div className="mt-20 py-10 border-y border-white/5 overflow-hidden whitespace-nowrap bg-dark-lighter">
        <div className="flex animate-infinite-scroll gap-20">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-20">
              <span className="text-4xl lg:text-6xl font-bold opacity-20 flex items-center gap-4">
                <div className="w-4 h-4 bg-primary rounded-full"></div>
                UI/UX DESIGN
              </span>
              <span className="text-4xl lg:text-6xl font-bold opacity-20 flex items-center gap-4">
                <div className="w-4 h-4 bg-primary rounded-full"></div>
                APP DEVELOPMENT
              </span>
              <span className="text-4xl lg:text-6xl font-bold opacity-20 flex items-center gap-4">
                <div className="w-4 h-4 bg-primary rounded-full"></div>
                GRAPHIC DESIGN
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/about1/400/500" alt="Work" className="rounded-2xl w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
                <div className="bg-primary p-8 rounded-2xl text-dark">
                  <h3 className="text-5xl font-bold mb-1">10+</h3>
                  <p className="text-sm font-bold uppercase tracking-wider">Years Experience</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <img src="https://picsum.photos/seed/about2/400/500" alt="Work" className="rounded-2xl w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/about3/400/300" alt="Work" className="rounded-2xl w-full aspect-square object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>

          <div>
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">ABOUT ME</span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Exploring Creativity to Shape a <span className="text-primary">Better Future.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              I transform imagination into impactful and meaningful designs that inspire change, spark innovation, and redefine digital creativity.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div>
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider">Name:</p>
                <p className="font-bold">Ethan Miller</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider">Phone:</p>
                <p className="font-bold">+880 12345 6789</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider">Email:</p>
                <p className="font-bold">info@gmail.com</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider">Website:</p>
                <p className="font-bold">www.dribbble.com</p>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
                Read More
                <ArrowUpRight size={20} />
              </button>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/ethan-small/100/100" alt="Ethan" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-sm">Ethan Miller</p>
                  <p className="text-gray-500 text-xs">Web Designer & Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-32 flex flex-wrap justify-center lg:justify-between items-center gap-12 opacity-50 grayscale">
          {['LogoIpsum', 'LogoIpsum', 'LogoIpsum', 'LogoIpsum', 'LogoIpsum'].map((logo, i) => (
            <div key={i} className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <div className="w-6 h-6 bg-white rounded-full"></div>
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      id: '01',
      title: 'App Development',
      description: 'There are many variations of passages',
      image: 'https://picsum.photos/seed/service1/600/400'
    },
    {
      id: '02',
      title: 'UI/UX Design',
      description: 'There are many variations of passages',
      image: 'https://picsum.photos/seed/service2/600/400'
    },
    {
      id: '03',
      title: 'Website Development',
      description: 'There are many variations of passages',
      image: 'https://picsum.photos/seed/service3/600/400'
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-dark-lighter">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">SERVICES</span>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Delivering Excellence Through <span className="text-primary">Experience.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 mb-8">
              With years of hands-on expertise, I craft innovative, high-quality digital solutions that drive lasting success.
            </p>
            <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
              View All
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div 
              key={service.id}
              whileHover={{ y: -10 }}
              className="group bg-dark p-8 rounded-3xl border border-white/5 hover:border-primary/50 transition-all"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-4xl font-bold opacity-10">{service.id}</span>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-dark transition-all">
                  <ArrowUpRight size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8">{service.description}</p>
              <div className="rounded-2xl overflow-hidden aspect-video">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { title: 'Data Visualization', category: 'Designing the Beauty Behind the Data.', image: 'https://picsum.photos/seed/p1/800/600' },
    { title: 'Graphic Design', category: 'Designing the Beauty Behind the Data.', image: 'https://picsum.photos/seed/p2/800/600' },
    { title: 'Dream Site', category: 'Designing the Beauty Behind the Data.', image: 'https://picsum.photos/seed/p3/800/600' },
    { title: 'Web Design & Development', category: 'Designing the Beauty Behind the Data.', image: 'https://picsum.photos/seed/p4/800/600' },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">PROJECT</span>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Where Design Meets <span className="text-primary">Function.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 mb-8">
              Showcasing creative projects blending design, strategy, and innovation for meaningful digital experiences.
            </p>
            <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
              View All
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`group relative rounded-3xl overflow-hidden aspect-[4/3] ${i === 3 ? 'lg:col-span-2' : ''}`}
            >
              <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-dark via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-400">{project.category}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary text-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Figma', level: 90 },
    { name: 'Web Design', level: 95 },
    { name: 'App Development', level: 85 },
    { name: 'Graphic Design', level: 80 },
  ];

  return (
    <section className="py-24 lg:py-32 bg-dark-lighter">
      <div className="container mx-auto px-6 text-center">
        <span className="text-primary font-bold tracking-widest text-sm mb-4 block">SKILLS</span>
        <h2 className="text-4xl lg:text-6xl font-bold mb-6">
          Explore the Core Skills <br /> Behind <span className="text-primary">My Work.</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-20 text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto text-left">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold">{skill.name}</span>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-primary"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { id: '01', title: 'Research & Discovery', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.' },
    { id: '03', title: 'Design & Concept', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.' },
    { id: '05', title: 'Testing & Review', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.' },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 text-center">
        <span className="text-primary font-bold tracking-widest text-sm mb-4 block">WORK PROCESS</span>
        <h2 className="text-4xl lg:text-6xl font-bold mb-6">
          Step-by-Step Process Behind <br /> Every <span className="text-primary">Great Project.</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-20 text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>

        <div className="relative flex flex-col md:flex-row justify-between gap-12 max-w-5xl mx-auto">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -z-0 hidden md:block"></div>
          
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex-1 bg-dark p-8 rounded-3xl border border-white/5">
              <div className="w-16 h-16 bg-dark-lighter rounded-full flex items-center justify-center border border-primary/30 mx-auto mb-8 text-2xl font-bold text-primary">
                {step.id}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: 'Basic Plan',
      price: '50',
      features: ['1 Page Portfolio Design', '1 Free Revision', 'Basic Support', 'Basic SEO setup'],
      icon: <Globe size={32} />
    },
    {
      name: 'Standard Plan',
      price: '150',
      features: ['3-5 Pages Design', '3 Revisions', 'Responsive Layout', 'SEO Optimization'],
      icon: <Globe size={32} />,
      popular: true
    },
    {
      name: 'Premium Plan',
      price: '300',
      features: ['Everything in Standard', 'E-commerce or Blog Integration', 'Advanced Custom Features', 'Priority Support'],
      icon: <Globe size={32} />
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-dark-lighter">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest text-sm mb-4 block">PRICING</span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Affordable Plans for <br /> <span className="text-primary">Every Need.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`bg-dark p-10 rounded-3xl border ${plan.popular ? 'border-primary' : 'border-white/5'} relative`}>
              {plan.popular && (
                <span className="absolute top-6 right-6 bg-primary text-dark text-[10px] font-bold px-3 py-1 rounded-full uppercase">Popular</span>
              )}
              <div className="text-primary mb-8">{plan.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-8">Clear, simple, and transparent pricing designed to meet all your needs.</p>
              <div className="flex items-end gap-2 mb-10">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-500 mb-2">/per month</span>
              </div>
              <ul className="space-y-4 mb-12">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.popular ? 'bg-primary text-dark hover:bg-white' : 'bg-white/5 text-white hover:bg-primary hover:text-dark'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [active, setActive] = useState(0);
  const faqs = [
    { q: 'How to Change My Photo From Admin Dashboard?', a: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast.' },
    { q: 'How to Change My Password easily?', a: 'You can change your password in the account settings section of your dashboard.' },
    { q: 'How to Change My Subscription Plan using PayPal?', a: 'Navigate to the billing section and select PayPal as your payment method to update your plan.' },
    { q: 'How to Change My Password easily?', a: 'You can change your password in the account settings section of your dashboard.' },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest text-sm mb-4 block">FAQS</span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Your Questions, My Clear and <br /> <span className="text-primary">Honest Answers.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/10">
                <button 
                  onClick={() => setActive(active === i ? -1 : i)}
                  className="w-full py-6 flex justify-between items-center text-left hover:text-primary transition-colors"
                >
                  <span className="text-lg font-bold">{faq.q}</span>
                  {active === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                <AnimatePresence>
                  {active === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-gray-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="bg-dark-lighter p-12 rounded-3xl border border-white/5 relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-dark mb-8">
                <Phone size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Want to know something? Ask.</h3>
              <p className="text-gray-400 mb-8">Curious about my work or services? Reach out anytime here.</p>
              <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all mb-12">
                Contact Now
                <ArrowUpRight size={20} />
              </button>
              
              <div className="pt-12 border-t border-white/10">
                <p className="text-xl font-bold mb-2">24/7 Service</p>
                <p className="text-gray-400 text-sm mb-4">Your needs, our promise.</p>
                <p className="text-2xl font-bold text-primary">+880 12345 6789</p>
              </div>
            </div>
            {/* Background Image */}
            <img src="https://picsum.photos/seed/faq/600/600" alt="Support" className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-20 grayscale" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-dark-lighter">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">CONTACT US</span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8">
              Get In Touch <br /> <span className="text-primary">With Me.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Have a project or question? Feel free to reach out anytime here directly.
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-dark flex items-center justify-center text-primary shrink-0 border border-white/5">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-xl font-bold mb-2">Our Address</p>
                  <p className="text-gray-400">Dhaka, Bangladesh. <br /> Sirajgong, Kazipur, 6710.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full bg-dark flex items-center justify-center text-primary shrink-0 border border-white/5">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-xl font-bold mb-2">Connect With Me</p>
                  <p className="text-gray-400">Email: info@gmail.com <br /> Phone: +880 12345 6789</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark p-10 lg:p-16 rounded-3xl border border-white/5">
            <h3 className="text-3xl font-bold mb-8">Connect With <span className="text-primary">Us.</span></h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" className="w-full bg-dark-lighter border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all" />
                <input type="email" placeholder="Email Address" className="w-full bg-dark-lighter border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all" />
              </div>
              <select className="w-full bg-dark-lighter border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all text-gray-400">
                <option>Select Service</option>
                <option>Web Development</option>
                <option>UI/UX Design</option>
                <option>App Development</option>
              </select>
              <input type="text" placeholder="Subject" className="w-full bg-dark-lighter border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all" />
              <textarea placeholder="Write Your Message" rows={4} className="w-full bg-dark-lighter border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all resize-none"></textarea>
              <button className="w-full bg-primary text-dark py-5 rounded-full font-bold text-lg hover:bg-white transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-24 pb-12 bg-dark border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-dark font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter">ETHAN</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-dark-lighter border border-white/10 flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Me', 'Services', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2">
                    <ArrowUpRight size={14} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-gray-400">+880 12345 6789 <br /> 678 759 12345</span>
              </li>
              <li className="flex gap-4">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-gray-400">info@domain.com <br /> dhaka, Bangladesh.</span>
              </li>
              <li className="flex gap-4">
                <Globe size={20} className="text-primary shrink-0" />
                <span className="text-gray-400">www.Roxthemes.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Newsletter</h4>
            <p className="text-gray-400 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.</p>
            <div className="relative">
              <input type="email" placeholder="Email Address" className="w-full bg-dark-lighter border border-white/10 rounded-full px-6 py-4 pr-16 focus:border-primary outline-none transition-all" />
              <button className="absolute right-2 top-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-dark hover:bg-white transition-all">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>Copyright © 2025 Ethan By Roxthemes. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">Terms & Conditions</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Team = () => {
  const members = [
    { name: 'James Wilson', role: 'Operations Manager', image: 'https://picsum.photos/seed/team1/400/500' },
    { name: 'James Wilson', role: 'Operations Manager', image: 'https://picsum.photos/seed/team2/400/500' },
    { name: 'James Wilson', role: 'Operations Manager', image: 'https://picsum.photos/seed/team3/400/500' },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">TEAM MEMBER</span>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Those who bring my <span className="text-primary">work to life.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 mb-8">
              A creative team passionate about turning ideas into meaningful, high-quality digital experiences.
            </p>
            <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
              View All
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member, i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/5]">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-dark via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 text-center">
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
                <div className="flex justify-center gap-3 mt-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <div className="w-8 h-8 rounded-full bg-primary text-dark flex items-center justify-center cursor-pointer hover:bg-white">
                    <Facebook size={14} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary text-dark flex items-center justify-center cursor-pointer hover:bg-white">
                    <Twitter size={14} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary text-dark flex items-center justify-center cursor-pointer hover:bg-white">
                    <Linkedin size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 lg:py-32 bg-dark-lighter">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">CLIENT REVIEW</span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8">
              Trusted by clients <span className="text-primary">worldwide.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Real stories and heartfelt feedback from happy clients who trusted my work to bring results worldwide.
            </p>
            
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="text-primary">★</span>
              ))}
            </div>
            <p className="italic text-xl text-gray-300 mb-10 leading-relaxed">
              "Honest words from happy clients reflecting creativity, quality, and dedication behind every successful project delivered."
            </p>
            
            <div className="flex items-center gap-4">
              <img src="https://picsum.photos/seed/client/100/100" alt="Client" className="w-14 h-14 rounded-full object-cover" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold">James Wilson</p>
                <p className="text-gray-500 text-sm">Founder & CEO</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-dark p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
              <img src="https://picsum.photos/seed/google/100/100" alt="Google" className="w-12 h-12 mb-6 grayscale" referrerPolicy="no-referrer" />
              <p className="text-3xl font-bold mb-2">Google</p>
              <p className="text-gray-500 text-sm">1.5k Ratings</p>
            </div>
            <div className="bg-primary p-8 rounded-3xl text-dark flex flex-col items-center text-center">
              <div className="flex -space-x-4 mb-6">
                {[1, 2, 3].map((i) => (
                  <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-10 h-10 rounded-full border-2 border-primary object-cover" referrerPolicy="no-referrer" />
                ))}
                <div className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center text-[10px] font-bold border-2 border-primary">+</div>
              </div>
              <p className="text-3xl font-bold mb-2">15k+</p>
              <p className="text-dark/60 text-sm font-bold">Happy Clients</p>
            </div>
            <div className="col-span-2 bg-dark p-8 rounded-3xl border border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Genuine Google Reviews from Satisfied Portfolio Clients.</h3>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold">5.0</span>
                  <div className="flex text-primary">
                    {[1, 2, 3, 4, 5].map((i) => <span key={i}>★</span>)}
                  </div>
                </div>
              </div>
              <button className="w-12 h-12 rounded-full bg-primary text-dark flex items-center justify-center hover:bg-white transition-all">
                <ArrowUpRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: 'My Inspiring Journey From Beginner to...',
      date: 'November 6, 2025',
      image: 'https://picsum.photos/seed/blog1/600/400',
      desc: 'I started with basic HTML and CSS, and step by step became a professional developer...'
    },
    {
      title: 'Creative Design Ideas That Make Websites...',
      date: 'November 6, 2025',
      image: 'https://picsum.photos/seed/blog2/600/400',
      desc: 'A website\'s success depends on smart design and usability. I share creative UI/UX ideas that...'
    },
    {
      title: 'Freelancing Freedom and Challenges Every New...',
      date: 'November 6, 2025',
      image: 'https://picsum.photos/seed/blog3/600/400',
      desc: 'Freelancing gives freedom and flexibility, but demands discipline. I share real experiences on managing time...'
    }
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-sm mb-4 block">BLOG</span>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Explore My Creative <span className="text-primary">Journey.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 mb-8">
              Discover insights, ideas, and experiences that shape my creative projects and journey.
            </p>
            <button className="bg-primary text-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all">
              View All
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group bg-dark-lighter rounded-3xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all"
            >
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 uppercase tracking-widest">
                  <span>{post.date}</span>
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  <span>0 Comments</span>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-8 line-clamp-2">{post.desc}</p>
                <button className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        
        {/* CTA Section 1 */}
        <section className="py-20 bg-primary text-dark">
          <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-10">
            <h2 className="text-4xl lg:text-6xl font-bold max-w-3xl">
              Let's Design Something <span className="underline italic">Extraordinary.</span>
            </h2>
            <button className="bg-dark text-white px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-white hover:text-dark transition-all shrink-0">
              <Phone size={24} />
              Contact Now
            </button>
          </div>
        </section>

        <Projects />
        <Skills />
        <Process />

        {/* CTA Section 2 */}
        <section className="py-24 relative overflow-hidden">
          <img src="https://picsum.photos/seed/cta/1920/600" alt="CTA" className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-dark/60"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl lg:text-7xl font-bold mb-10">
              Empower Yourself Through <br /> <span className="text-primary">Learning and Growth.</span>
            </h2>
            <button className="bg-primary text-dark px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-white transition-all mx-auto">
              <Phone size={24} />
              Contact Now
            </button>
          </div>
        </section>

        <Team />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />

        {/* Final CTA */}
        <section className="py-24 bg-dark">
          <div className="container mx-auto px-6">
            <div className="bg-dark-lighter p-12 lg:p-20 rounded-[4rem] border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold mb-6">
                  Creative Ideas to <br /> Elevate Your <span className="text-primary">Brand.</span>
                </h2>
                <div className="flex items-center gap-3 justify-center lg:justify-start text-gray-400">
                  <Check className="text-primary" />
                  <span>Creative Strategy</span>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="bg-primary text-dark px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-white transition-all">
                  Let's Work Together
                </button>
                <button className="bg-white/5 text-white px-10 py-5 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-primary hover:text-dark transition-all">
                  <Phone size={24} />
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
