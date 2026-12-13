import React, { useLayoutEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Header, FolderIcon } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { NAV } from "../data/portfolio.js";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const touchStart = useRef(null);
  const currentIndex = NAV.findIndex(([id]) => location.pathname === `/${id}`);
  const current = NAV[currentIndex]?.[1];
  const direction = location.state?.direction ?? 0;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  function adjacent(step) {
    return NAV[(currentIndex + step + NAV.length) % NAV.length];
  }

  function rotate(step) {
    navigate(`/${adjacent(step)[0]}`, { state: { direction: step } });
  }

  function handleKeys(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    rotate(event.key === "ArrowLeft" ? -1 : 1);
  }

  function startSwipe(event) {
    touchStart.current = null;
    if (
      event.touches.length !== 1 ||
      event.target.closest("dialog, input, textarea, select, [contenteditable]")
    )
      return;
    const touch = event.touches[0];
    touchStart.current = {
      id: touch.identifier,
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function endSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length) return;
    const touch = Array.from(event.changedTouches).find(
      (point) => point.identifier === start.id,
    );
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 58 || Math.abs(dx) <= Math.abs(dy) * 1.5) return;
    rotate(dx < 0 ? 1 : -1);
  }

  function sectionArrow(step) {
    const [id, title] = adjacent(step);
    const previous = step < 0;
    const arrow = (
      <span className="section-reel-chevron" aria-hidden="true">
        {previous ? "‹" : "›"}
      </span>
    );
    return (
      <Link
        className="section-reel-arrow"
        to={`/${id}`}
        state={{ direction: step }}
        aria-label={`${previous ? "Seção anterior" : "Próxima seção"}: ${title}`}
      >
        {previous && arrow}
        <span>{title}</span>
        {!previous && arrow}
      </Link>
    );
  }

  return (
    <>
      <Header />
      <main
        id="topo"
        className="file-main"
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {current && (
          <div className="wrap">
            <nav
              className="section-reel"
              aria-label="Roleta de seções"
              onKeyDown={handleKeys}
            >
              {sectionArrow(-1)}
              <div aria-live="polite" className="section-reel-current">
                <div className="file-path" key={location.pathname}>
                  <FolderIcon />
                  {current}
                </div>
              </div>
              {sectionArrow(1)}
            </nav>
          </div>
        )}
        <div
          className="file-page"
          key={location.pathname}
          style={{
            "--folder-reel-x": `${direction * 26}px`,
            "--folder-reel-turn": `${direction * 8}deg`,
          }}
        >
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
