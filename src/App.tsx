import { useState, useEffect } from 'react';
import svgPaths from "./imports/svg-oglmq7b7us";
import imgRectangle1 from "figma:asset/be853472572eafd08904b458eac714ff06392424.png";
import imgThumb from "figma:asset/b8949febdc9e4507196f7466a0665979eb6de2f7.png";
import imgThumb1 from "figma:asset/b72a999a1c4c67f50bd9b4e86944b6417f12eaef.png";
import imgThumb2 from "figma:asset/43baaf07bc65a43323de2991ae632a5b54d0d3cc.png";
import imgThumb3 from "figma:asset/6d043746b508ef10fd6f10f873dd90708fc4d624.png";
import imgThumb4 from "figma:asset/5f15562126cbe1fa9d0bb6cc3897906655e570c3.png";
import imgThumb5 from "figma:asset/cf548b2090de75dcf32ef4ff96929c1e207ae4eb.png";
import imgImage5 from "figma:asset/a313783abd22676bef2d595d54963a48c5b348c4.png";
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';

const heroSlides = [
  imgRectangle1,
  "https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYwOTUwNzQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjByb29tfGVufDF8fHx8MTc2MDk3ODA0NXww&ixlib=rb-4.1.0&q=80&w=1080"
];

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = heroSlides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[500px] md:h-[600px] lg:h-[760px] relative shrink-0 w-full">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <div className="absolute bg-[#080808]/40 inset-0 z-10" />
            <img
              alt={`Hero slide ${index + 1}`}
              className="absolute max-w-none object-center object-cover size-full"
              src={slide}
            />
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="absolute content-stretch flex flex-col gap-4 md:gap-6 lg:gap-[38px] items-center left-[5%] right-[5%] md:left-[10%] md:right-[10%] lg:left-[22.6%] lg:right-[22.19%] top-1/2 -translate-y-1/2 z-20 px-4">
        <p className="capitalize font-['Roboto:Medium',_sans-serif] font-medium leading-[normal] relative shrink-0 text-lg md:text-2xl lg:text-[32px] text-center text-white w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          Lorem ipsum dolor sit amet
        </p>
        <p className="font-['Roboto:Medium',_sans-serif] font-medium leading-[normal] relative shrink-0 text-3xl md:text-5xl lg:text-[72px] text-white uppercase text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          Lorem ipsum dolor sit amet
        </p>
        <button className="bg-[#ffcc00] box-border content-stretch flex gap-[10px] items-center justify-center px-6 py-3 lg:p-[10px] relative rounded-[5px] shrink-0 hover:opacity-90 transition-opacity">
          <p className="capitalize font-['Roboto:Medium',_sans-serif] font-medium leading-[normal] relative shrink-0 text-sm md:text-base lg:text-[16px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            Lorem ipsum dolor
          </p>
        </button>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 lg:left-[30px] top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm border-2 border-white/50 rounded-full w-10 h-10 md:w-12 md:h-12 lg:w-[50px] lg:h-[50px] flex items-center justify-center hover:bg-[#ffcc00]/80 hover:border-[#ffcc00] transition-all hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 lg:right-[30px] top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm border-2 border-white/50 rounded-full w-10 h-10 md:w-12 md:h-12 lg:w-[50px] lg:h-[50px] flex items-center justify-center hover:bg-[#ffcc00]/80 hover:border-[#ffcc00] transition-all hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 md:bottom-8 lg:bottom-[44px] left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 lg:gap-[14px] items-center z-30">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-[12px] md:h-[15px] rounded-[15px] transition-all hover:bg-[#ffcc00]/80 ${
              index === currentSlide
                ? 'w-[30px] md:w-[40px] bg-[#ffcc00]'
                : 'w-[12px] md:w-[15px] bg-[#d9d9d9]'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="h-[36px] relative shrink-0 w-[40px]" data-name="Group">
      <div className="absolute inset-[-4.17%_-3.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 43 39">
          <g id="Group">
            <path d={svgPaths.p3988fd80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
            <path d={svgPaths.p3184aa80} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinejoin="round" strokeWidth="3" />
            <path d={svgPaths.p127bc280} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function HugeiconsProfile02() {
  return (
    <div className="bg-[#ffcc00] box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[4px] py-[6px] relative rounded-[65px] shrink-0 size-[130px]" data-name="hugeicons:profile-02">
      <Group />
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[22px] items-center px-[20px] py-0 relative shrink-0 w-full max-w-[420px]">
      <HugeiconsProfile02 />
      <div className="relative shrink-0 w-full">
        <div className="flex flex-col items-center size-full">
          <div className="box-border capitalize content-stretch flex flex-col gap-4 md:gap-[27px] items-center px-[20px] py-0 relative text-center w-full">
            <p className="font-['Roboto:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#333333] text-2xl md:text-3xl lg:text-[35px]" style={{ fontVariationSettings: "'wdth' 100" }}>
              Profile
            </p>
            <div className="font-['Roboto:Regular',_sans-serif] font-normal leading-[normal] relative shrink-0 text-[#555555] text-sm md:text-base w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
              <p className="mb-0" dir="auto">
                Lorem ipsum dolor sit amet consectetur. Cursus quam tincidunt sed aliquet tortor lacus malesuada sed. Mi porttitor odio proin interdum vitae enim odio eget.
              </p>
              <p dir="auto">{`Donec urna maecenas pharetra nunc enim aliquet mauris odio a. Lacus morbi faucibus nulla cras `}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioCard({ imgSrc, title }: { imgSrc: string; title: string }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[22px] items-center px-[20px] py-0 relative shrink-0 w-full max-w-[420px]">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip relative shrink-0 w-full aspect-square max-w-[420px]">
        <img alt={title} className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full" src={imgSrc} />
      </div>
      <div className="box-border capitalize content-stretch flex flex-col gap-4 md:gap-[27px] items-center px-[20px] py-0 relative shrink-0 text-center w-full">
        <p className="font-['Roboto:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#333333] text-2xl md:text-3xl lg:text-[35px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          {title}
        </p>
        <div className="font-['Roboto:Regular',_sans-serif] font-normal leading-[normal] relative shrink-0 text-[#555555] text-sm md:text-base w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="mb-0" dir="auto">
            Lorem ipsum dolor sit amet consectetur. Cursus quam tincidunt sed aliquet tortor lacus malesuada sed. Mi porttitor odio proin interdum vitae enim odio eget.
          </p>
          <p dir="auto">{`Donec urna maecenas pharetra nunc enim aliquet mauris odio a. Lacus morbi faucibus nulla cras `}</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const portfolioItems = [
    { img: imgThumb, title: "Design 01" },
    { img: imgThumb1, title: "Design 01" },
    { img: imgThumb2, title: "Design 01" },
    { img: imgThumb3, title: "Design 01" },
    { img: imgThumb4, title: "Design 01" },
    { img: imgThumb5, title: "Design 01" }
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full min-h-screen bg-white">
      {/* Header */}
      <header className="absolute top-4 md:top-12 lg:top-[90px] left-4 md:left-8 lg:left-[310px] right-4 md:right-8 lg:right-[295px] flex justify-between items-center z-50 px-4 md:px-0">
        <h1 className="capitalize font-['Roboto:Medium',_sans-serif] font-medium text-2xl md:text-3xl lg:text-[44px] text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
          Figma
        </h1>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-4 lg:gap-[21px] items-center">
          {['About', 'Portfolio', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.toLowerCase());
              }}
              className="capitalize font-['Roboto:Medium',_sans-serif] font-medium text-xs lg:text-[14px] text-white hover:opacity-80 transition-opacity"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/90 z-40 md:hidden">
          <nav className="flex flex-col items-center justify-center h-full gap-8">
            {['About', 'Portfolio', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.toLowerCase());
                }}
                className="capitalize font-['Roboto:Medium',_sans-serif] font-medium text-2xl text-white hover:text-[#ffcc00] transition-colors"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <section id="about" className="box-border content-stretch flex flex-col gap-10 md:gap-16 lg:gap-[70px] items-center px-4 md:px-8 py-12 md:py-16 lg:py-[100px] relative shrink-0 w-full">
        <div className="capitalize content-stretch flex flex-col gap-4 md:gap-6 lg:gap-[27px] items-center leading-[normal] relative shrink-0 text-center w-full max-w-[600px]">
          <p className="font-['Roboto:Bold',_sans-serif] font-bold relative shrink-0 text-[#232323] text-3xl md:text-4xl lg:text-[40px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
            About
          </p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#555555] text-sm md:text-base w-full px-4" style={{ fontVariationSettings: "'wdth' 100" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </p>
        </div>
        <div className="content-center flex flex-wrap gap-6 md:gap-8 lg:gap-[21px] items-start justify-center relative shrink-0 w-full">
          {[...Array(3).keys()].map((_, i) => (
            <ProfileCard key={i} />
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-[#ebebeb] box-border content-stretch flex gap-[10px] items-center justify-center px-4 md:px-8 py-12 md:py-16 lg:p-[10px] relative shrink-0 w-full">
        <div className="box-border content-stretch flex flex-col gap-10 md:gap-16 lg:gap-[70px] items-center px-0 py-8 md:py-12 lg:py-[100px] relative shrink-0 w-full max-w-[1302px]">
          <div className="capitalize content-stretch flex flex-col gap-4 md:gap-6 lg:gap-[27px] items-center leading-[normal] relative shrink-0 w-full max-w-[600px]">
            <p className="font-['Roboto:Bold',_sans-serif] font-bold relative shrink-0 text-[#232323] text-3xl md:text-4xl lg:text-[40px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
              Portfolio
            </p>
            <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#555555] text-sm md:text-base text-center w-full px-4" style={{ fontVariationSettings: "'wdth' 100" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </p>
          </div>
          <div className="content-center flex flex-wrap gap-6 md:gap-8 lg:gap-[21px] items-start justify-center relative shrink-0 w-full">
            {portfolioItems.map((item, index) => (
              <PortfolioCard key={index} imgSrc={item.img} title={item.title} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#434343] box-border content-stretch flex gap-[10px] items-center justify-center px-4 md:px-8 py-12 md:py-16 lg:p-[10px] relative shrink-0 w-full">
        <div className="box-border content-stretch flex flex-col gap-10 md:gap-16 lg:gap-[70px] items-center px-0 py-8 md:py-12 lg:py-[100px] relative shrink-0 w-full max-w-[1368px]">
          <div className="capitalize content-stretch flex flex-col gap-4 md:gap-6 lg:gap-[27px] items-center leading-[normal] relative shrink-0 text-white w-full max-w-[600px]">
            <p className="font-['Roboto:Bold',_sans-serif] font-bold relative shrink-0 text-3xl md:text-4xl lg:text-[40px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
              Contact us
            </p>
            <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-sm md:text-base text-center w-full px-4" style={{ fontVariationSettings: "'wdth' 100" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </p>
          </div>
          <div className="content-stretch flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-[70px] items-center justify-center relative shrink-0 w-full">
            <form className="content-stretch flex flex-col gap-3 md:gap-[14px] items-start justify-center relative shrink-0 w-full max-w-[531px]">
              <input
                type="text"
                placeholder="Your Name?"
                className="h-[38px] md:h-[38.016px] w-full bg-[#d9d9d9] px-[16px] capitalize font-['Inter:Regular',_sans-serif] font-normal text-sm md:text-base text-[#636363] border-none outline-none"
              />
              <input
                type="text"
                placeholder="Your Number?"
                className="h-[38px] md:h-[38.016px] w-full bg-[#d9d9d9] px-[16px] capitalize font-['Inter:Regular',_sans-serif] font-normal text-sm md:text-base text-[#636363] border-none outline-none"
              />
              <input
                type="text"
                placeholder="Your Adress?"
                className="h-[38px] md:h-[38.016px] w-full bg-[#d9d9d9] px-[16px] capitalize font-['Inter:Regular',_sans-serif] font-normal text-sm md:text-base text-[#636363] border-none outline-none"
              />
              <textarea
                placeholder="Your Questions?"
                className="h-[200px] md:h-[267px] w-full bg-[#d9d9d9] p-[16px] capitalize font-['Inter:Regular',_sans-serif] font-normal text-sm md:text-base text-[#636363] border-none outline-none resize-none"
              />
              <button type="submit" className="h-[56px] w-full bg-[#ffcc00] border-none cursor-pointer hover:opacity-90 transition-opacity rounded-md flex items-center justify-center">
                <span className="font-['Roboto:Medium',_sans-serif] font-medium text-white">Send Message</span>
              </button>
            </form>
            <div className="bg-[#c4c4c4] h-[300px] md:h-[400px] lg:h-[498px] overflow-hidden relative shrink-0 w-full max-w-[531px] lg:max-w-[719px] rounded-md">
              <img alt="Map" className="w-full h-full object-cover" src={imgImage5} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
