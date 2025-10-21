import { useEffect, useRef, useState } from "react";

export function BottomAdBanner() {
  const adContainerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    // Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !scriptLoadedRef.current) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "50px" }
    );

    if (adContainerRef.current) {
      observer.observe(adContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || scriptLoadedRef.current) return;

    // Fast load ad - reduced delay to ensure 2 second load
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        scriptLoadedRef.current = true;
        
        // Create a separate container div for the ad script to manipulate
        const adScriptContainer = document.createElement('div');
        adScriptContainer.id = 'container-e383598bc4cb00d6e50f84ed9048e6d6';
        
        const invokeScript = document.createElement('script');
        invokeScript.async = true;
        invokeScript.defer = true;
        invokeScript.setAttribute('data-cfasync', 'false');
        invokeScript.src = '//reverencecolourful.com/e383598bc4cb00d6e50f84ed9048e6d6/invoke.js';
        
        adScriptContainer.appendChild(invokeScript);
        
        if (adContainerRef.current) {
          adContainerRef.current.appendChild(adScriptContainer);
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div className="w-full bg-background border-t border-border mt-6">
      <div className="flex items-center justify-center min-h-[50px] py-4">
        <div ref={adContainerRef}>
          {!isVisible && <div className="h-[50px] w-full max-w-[728px] animate-pulse bg-muted" />}
        </div>
      </div>
    </div>
  );
}
