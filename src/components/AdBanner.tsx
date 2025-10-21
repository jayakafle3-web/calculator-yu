import { useEffect, useRef, useState } from "react";

export function AdBanner() {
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
      { rootMargin: "100px" }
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
        
        // Set atOptions for the ad
        (window as any).atOptions = {
          'key': 'bbc8c6c6fac9d315acc6311acdb5ac8b',
          'format': 'iframe',
          'height': 50,
          'width': 320,
          'params': {}
        };

        // Create a separate container div for the ad script to manipulate
        const adScriptContainer = document.createElement('div');
        adScriptContainer.id = 'ad-script-container-top';
        
        // Load the ad script asynchronously with priority
        const invokeScript = document.createElement('script');
        invokeScript.type = 'text/javascript';
        invokeScript.async = true;
        invokeScript.src = '//reverencecolourful.com/bbc8c6c6fac9d315acc6311acdb5ac8b/invoke.js';
        
        adScriptContainer.appendChild(invokeScript);
        
        if (adContainerRef.current) {
          adContainerRef.current.appendChild(adScriptContainer);
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div className="w-full bg-background border-b border-border">
      <div className="flex items-center justify-center min-h-[50px] py-2">
        <div ref={adContainerRef}>
          {!isVisible && <div className="h-[50px] w-[320px] animate-pulse bg-muted" />}
        </div>
      </div>
    </div>
  );
}
