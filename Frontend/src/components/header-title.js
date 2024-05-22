import { useCallback } from "react";
import "./header-title.css";

const HeaderTitle = () => {
  const onFrameButtonClick = useCallback(() => {
    const anchor = document.querySelector("[data-scroll-to='willkommenText']");
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  return (
    <div className="image-panel">
      <div className="inner-image">
        <div className="image-content">
          <img
            className="image-content-child"
            loading="lazy"
            alt=""
            src="/group-23.svg"
          />
          <div className="image-content-inner">
            <div className="group-parent2">
              <img
                className="group-icon10"
                loading="lazy"
                alt=""
                src="/group.svg"
              />
              <img className="vector-icon15" alt="" src="/vector-1.svg" />
              <img className="vector-icon16" alt="" src="/vector-2.svg" />
            </div>
          </div>
        </div>
        <div className="book-panel">
          <div className="adventure-panel">
            <div className="zauberhafte-bilderbcher-fr-container1">
              <span>{`Zauberhafte `}</span>
              <span className="bilderbcher1">{`Bilderbücher `}</span>
              <span>{`für `}</span>
              <span className="kleine1">kleine</span>
              <span> Abenteurer</span>
            </div>
            <div className="description-panel">
              <div className="entdecken-sie-eine1">
                Entdecken Sie eine Welt voller Magie und Abenteuer mit unseren
                fesselnden Bilderbüchern, die die Fantasie Ihrer kleinen
                Entdecker entfachen!
              </div>
            </div>
          </div>
        </div>
        <div className="inner-image-inner">
          <button
            className="button-content-parent"
            onClick={onFrameButtonClick}
          >
            <div className="button-content">
              <button className="entdecken1">Entdecken</button>
            </div>
            <img className="empty-icon" alt="" src="/frame-1.svg" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeaderTitle;
