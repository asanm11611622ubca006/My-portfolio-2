import { useRef, useEffect } from 'react';
import { Globe, ArrowRight } from 'lucide-react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let fadeAnimation: number;
    let fadeOutStarted = false;

    // Helper for opacity animation with requestAnimationFrame
    const animateOpacity = (start: number, end: number, duration: number, callback?: () => void) => {
      const startTime = performance.now();
      
      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing can be linear since it's just opacity
        const currentOpacity = start + (end - start) * progress;
        
        if (videoRef.current) {
          videoRef.current.style.opacity = currentOpacity.toString();
        }

        if (progress < 1) {
          fadeAnimation = requestAnimationFrame(step);
        } else if (callback) {
          callback();
        }
      };
      
      cancelAnimationFrame(fadeAnimation);
      fadeAnimation = requestAnimationFrame(step);
    };

    const handleCanPlay = () => {
      video.muted = true;
      video.play().catch(e => console.error("Auto-play prevented", e));
      const currentOpacity = parseFloat(video.style.opacity || "0");
      animateOpacity(currentOpacity, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      const remainingTime = video.duration - video.currentTime;
      
      if (remainingTime <= 0.55 && !fadeOutStarted) {
        fadeOutStarted = true;
        const currentOpacity = parseFloat(video.style.opacity || "1");
        animateOpacity(currentOpacity, 0, 500);
      }
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => {
        video.currentTime = 0;
        fadeOutStarted = false;
        video.muted = true;
        video.play().catch(e => console.error("Auto-play prevented", e));
        animateOpacity(0, 1, 500);
      }, 100);
    };

    if (video.readyState >= 3) {
      handleCanPlay();
    }

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(fadeAnimation);
    };
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col bg-black">
      {/* Video Background */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
        style={{ opacity: 0 }}
        muted={true}
        autoPlay={true}
        playsInline={true}
        preload="auto"
      />

      {/* Navbar */}
      <nav className="relative z-20 px-6 py-6 w-full max-w-5xl mx-auto">
        <div className="liquid-glass rounded-full px-6 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <Globe className="text-white w-6 h-6" />
            <span className="text-white font-semibold text-lg ml-2">Chandra</span>
            <div className="hidden md:flex ml-8 gap-8">
              <a href="#projects" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Projects</a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors text-sm font-medium">About</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Contact</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://ckportfolio-psi.vercel.app" target="_blank" rel="noreferrer" className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Portfolio
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center mt-12 md:mt-24">
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white tracking-tight font-['Instrument_Serif'] flex flex-col items-center justify-center mb-6 text-center">
          Building Intelligent Systems <br />
          <em className="italic font-['Instrument_Serif'] text-[0.8em]">with AI & Machine Learning</em>
        </h1>

        <p className="text-white/80 font-medium tracking-widest uppercase mb-8 text-sm md:text-base">
          AI Engineer | MCA Student | Full-Stack AI Developer
        </p>
        
        <div className="max-w-xl w-full mx-auto liquid-glass rounded-full flex items-center gap-3 pl-6 pr-2 py-2 mb-6">
          <input 
            type="text" 
            readOnly
            value="chandruchandru9045@gmail.com" 
            className="bg-transparent border-none outline-none text-white placeholder:text-white/40 flex-1 min-w-0 text-sm md:text-base focus:ring-0"
          />
          <a href="mailto:chandruchandru9045@gmail.com" className="bg-white rounded-full p-3 text-black hover:bg-white/90 transition-colors shrink-0">
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        
        <p className="text-white text-sm leading-relaxed px-4 max-w-md mx-auto mb-8">
          I am an aspiring AI Engineer with hands-on experience in Machine Learning, Deep Learning, and Full-Stack AI systems. I build scalable and production-ready AI applications.
        </p>

        <a href="tel:9791402934" className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">
          Call: 9791402934
        </a>
      </div>

      {/* Social Footer */}
      <div id="contact" className="relative z-10 flex justify-center gap-4 pb-12 mt-auto">
        <a href="https://github.com/asanm11611622ubca006" target="_blank" rel="noreferrer" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <InstagramIcon className="w-5 h-5" />
        </a>
        <a href="https://www.linkedin.com/in/chandra-kumar-8a1a7b318/" target="_blank" rel="noreferrer" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <TwitterIcon className="w-5 h-5" />
        </a>
        <a href="https://ckportfolio-psi.vercel.app" target="_blank" rel="noreferrer" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <Globe className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
