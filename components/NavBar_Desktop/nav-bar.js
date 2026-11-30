import styles from "./nav-bar.module.css";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";
import Magnetic from "../AnimatedUI/Magnetic";

const NavBar = () => {
  const [hover, setHover] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [currentHash, setCurrentHash] = useState("");
  const [currentPath, setCurrentPath] = useState("");
  const [mounted, setMounted] = useState(false);
  const [nameAnimationState, setNameAnimationState] = useState("idle");
  const router = useRouter();
  const { theme } = useTheme();

  // Set mounted state and initialize client-side values
  useEffect(() => {
    setMounted(true);
    setCurrentHash(window.location.hash);
    setCurrentPath(router.asPath.split("#")[0]);

    // Trigger entrance animation shortly after mount
    const animationTimer = setTimeout(() => {
      setNameAnimationState("entering");
    }, 50);

    // Listen for hash changes
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      clearTimeout(animationTimer);
    };
  }, [router.asPath]);

  // Update path when route changes
  useEffect(() => {
    const handleRouteChange = (url) => {
      setCurrentPath(url.split("#")[0]);
      setCurrentHash(window.location.hash);
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  // Auto-hide navbar on scroll down, show on scroll up
  useEffect(() => {
    let rafId = null;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;
      rafId = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const previous = lastScrollY.current;

        if (currentScrollY > previous + 50 && currentScrollY > 100) {
          setIsVisible(false);
        } else if (currentScrollY < previous - 50 || currentScrollY < 100) {
          setIsVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleMouseHover = useCallback((state) => {
    setHover(state);
    setNameAnimationState(state ? "hovering" : "idle");
  }, []);

  const handleScrollToSection = useCallback(
    (e, sectionId) => {
      // Allow browser defaults for modifier keys or middle clicks
      if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
      if (e && typeof e.preventDefault === "function") e.preventDefault();

      const basePath = currentPath || "/";
      const targetHash = `#${sectionId}`;

      const smoothScrollTo = () => {
        window.requestAnimationFrame(() => {
          const section = document.getElementById(sectionId);
          if (section) section.scrollIntoView({ behavior: "smooth" });
        });
      };

      // If not on the home page, navigate first, then scroll. Use the router
      // to set the hash (shallow) so the browser doesn't perform an instant
      // jump that fights our smooth scroll.
      if (basePath !== "/") {
        router.push("/" + targetHash).then(smoothScrollTo);
        return;
      }

      if (window.location.hash !== targetHash) {
        router.replace("/" + targetHash, undefined, { shallow: true });
      }
      smoothScrollTo();
    },
    [router, currentPath],
  );

  const handleNavigation = useCallback(
    (path) => {
      router.push(path);
    },
    [router],
  );

  // Determine active/selected state - only on client side after mount
  const hash = mounted ? currentHash : "";
  const path = mounted ? currentPath : "";

  const isProjects = path === "/projects" || path.startsWith("/projects/");
  const isHome = path === "/" && (hash === "" || hash === "#home-section");
  const isAbout = path === "/about";
  const isServices = path === "/services";
  const isResume = path === "/resume";
  const isArticles = path === "/insights" || path.startsWith("/insights/");
  const isContact = (path === "/" && hash === "#contact-section") || path === "/contact";

  // Determine which SVG to use based on theme
  const nameIconSrc =
    mounted && theme === "light"
      ? "/ghulam-mujtaba-wordmark-on-light.svg"
      : "/ghulam-mujtaba-wordmark-on-dark.svg";

  const logoIconSrc =
    mounted && theme === "light"
      ? "/personal-gm-monogram-on-light.png"
      : "/personal-gm-monogram-on-dark.png";

  // Get animation class for name
  const getNameAnimationClass = () => {
    switch (nameAnimationState) {
      case "entering":
        return styles.nameEntering;
      case "hovering":
        return styles.nameHovering;
      default:
        return "";
    }
  };

  const headerInlineStyle = mounted
    ? theme === "dark"
      ? {
          backgroundColor: "rgba(29, 33, 39, 0.95)",
          border: "1px solid rgba(0, 0, 0, 0.6)",
        }
      : {
          backgroundColor: "rgba(248, 250, 252, 0.92)",
          border: "1px solid rgba(226, 232, 240, 0.95)",
        }
    : undefined;

  return (
    <header
      className={`${styles.header} ${isVisible ? styles.visible : styles.hidden} ${mounted ? (theme === "light" ? styles.headerLight : "") : ""}`}
      style={headerInlineStyle}
    >
      {/* Left side navigation */}
      <div className={styles.leftNavigation}>
        {/* Home link */}
        <Link
          href="/#home-section"
          className={`${styles.home} ${isHome ? styles.active : ""} ${styles.navItem}`}
          onClick={(e) => handleScrollToSection(e, "home-section")}
          aria-label="Home section"
        >
          <b className={styles.homeText}>Home</b>
        </Link>

        {/* About page */}
        <Link
          href="/about"
          className={`${styles.about} ${isAbout ? styles.active : ""} ${styles.navItem}`}
          aria-label="About Ghulam Mujtaba"
        >
          <span className={styles.aboutText}>About</span>
        </Link>

        {/* Services page */}
        <Link
          href="/services"
          className={`${styles.project} ${isServices ? styles.active : ""} ${styles.navItem}`}
          aria-label="Services"
        >
          <span className={styles.projectText}>Services</span>
        </Link>
      </div>

      {/* Insights section */}
      <Link
        href="/insights"
        className={`${styles.project} ${isArticles ? styles.active : ""} ${styles.navItem}`}
        aria-label="Insights and articles"
      >
        <span className={styles.projectText}>Insights</span>
      </Link>

      {/* Logo and Name Animation - Central Element */}
      <Link
        href="/"
        className={`${styles.logoAnimation} ${hover ? styles.logoAnimationHover : ""}`}
        onMouseEnter={() => handleMouseHover(true)}
        onMouseLeave={() => handleMouseHover(false)}
        aria-label="Go to homepage - Ghulam Mujtaba"
      >
          {/* Logo Circle */}
          <span className={`${styles.logo} ${hover ? styles.logoHover : ""}`}>
            <Image
              className={styles.logoIcon}
              alt="GM Logo"
              src={logoIconSrc}
              width={40}
              height={40}
              priority
            />
          </span>

          {/* Name Typography with Animation */}
          <span className={`${styles.typo} ${hover ? styles.typoHover : ""}`}>
            <span
              className={`${styles.nameWrapper} ${getNameAnimationClass()}`}
            >
              <img
                className={`${styles.nameIcon} ${hover ? styles.nameIconHover : ""}`}
                loading="eager"
                alt="Ghulam Mujtaba"
                src={nameIconSrc}
                width="190"
                height="20"
              />
            </span>
          </span>
      </Link>

      {/* Right side navigation */}
      <div className={styles.rightNavigation}>
        {/* Resume section */}
        <Link
          href="/resume"
          className={`${styles.resume} ${isResume ? styles.active : ""} ${styles.navItem}`}
          aria-label="Resume"
        >
          <span className={styles.resumeText}>Resume</span>
        </Link>

        {/* Project section */}
        <Link
          href="/projects"
          className={`${styles.project} ${isProjects ? styles.active : ""} ${styles.navItem}`}
          aria-label="Projects showcase"
        >
          <span className={styles.projectText}>Projects</span>
        </Link>

        {/* Contact section — conversion CTA, magnetic on desktop */}
        <Magnetic>
          <Link
            href="/#contact-section"
            className={`${styles.contact} ${isContact ? styles.active : ""} ${styles.navItem}`}
            onClick={(e) => handleScrollToSection(e, "contact-section")}
            aria-label="Contact section"
          >
            <span className={styles.contactText}>Contact</span>
          </Link>
        </Magnetic>
      </div>
    </header>
  );
};

export default NavBar;
