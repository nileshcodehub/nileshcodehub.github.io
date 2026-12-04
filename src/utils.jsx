import userProfile from "./constant/constant.jsx";

const { phone, email } = userProfile?.profileLinks || {};

const HEADER_SCROLL_OFFSET = 20;

let activeScrollCleanup = null;

export const scrollToSection = (id) => {
  if (activeScrollCleanup) {
    activeScrollCleanup();
    activeScrollCleanup = null;
  }

  let lastTargetTop = null;

  const scrollTarget = () => {
    const el = document.getElementById(id);
    if (el) {
      const targetTop = Math.max(
        0,
        Math.round(el.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET)
      );
      if (lastTargetTop !== null && Math.abs(targetTop - lastTargetTop) <= 2) {
        return true;
      }
      lastTargetTop = targetTop;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
      return true;
    }
    return false;
  };

  scrollTarget();

  // Keep target aligned if lazy sections above it finish mounting and change page height
  let userInteracted = false;
  const stopWatching = () => {
    userInteracted = true;
    cleanup();
  };

  const onResizeOrMutate = () => {
    if (!userInteracted) {
      scrollTarget();
    }
  };

  const resizeObserver =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResizeOrMutate) : null;
  const mutationObserver =
    typeof MutationObserver !== "undefined" ? new MutationObserver(onResizeOrMutate) : null;

  resizeObserver?.observe(document.body);
  mutationObserver?.observe(document.body, { childList: true, subtree: true });

  window.addEventListener("wheel", stopWatching, { passive: true, once: true });
  window.addEventListener("touchstart", stopWatching, { passive: true, once: true });

  const timeoutId = setTimeout(() => {
    cleanup();
  }, 1500);

  function cleanup() {
    clearTimeout(timeoutId);
    resizeObserver?.disconnect();
    mutationObserver?.disconnect();
    window.removeEventListener("wheel", stopWatching);
    window.removeEventListener("touchstart", stopWatching);
    if (activeScrollCleanup === cleanup) {
      activeScrollCleanup = null;
    }
  }

  activeScrollCleanup = cleanup;
};

export const handleCall = () => {
  if (phone) {
    window.location.href = `tel:${phone}`;
  }
};

export const handleOpenMail = () => {
  if (email) {
    window.location.href = `mailto:${email}`;
  }
};

export const handleNavigate = (link) => {
  if (link) {
    window.open(link, "_blank", "noopener,noreferrer");
  }
};
