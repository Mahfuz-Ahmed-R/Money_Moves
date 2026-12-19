"use client";

import { useState } from "react";
import SocialShare from "@/components/SocialShare";

interface ArticleActionsProps {
  title: string;
  url: string;
  image: string;
}

export default function ArticleActions({
  title,
  url,
  image,
}: ArticleActionsProps) {
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied — ready to share.");
    } catch {
      showToast("Copy failed — copy the URL from your browser bar.");
    }
  };

  const pinHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(
    url
  )}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(
    title
  )}`;

  return (
    <>
      <div className="art-actions">
        <a
          className="mini-btn pin"
          href={pinHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Save to Pinterest
        </a>
        <button
          type="button"
          className="mini-btn"
          onClick={() => window.print()}
        >
          Print guide
        </button>
        <button type="button" className="mini-btn" onClick={handleCopy}>
          Copy link
        </button>
        <SocialShare title={title} url={url} description="" onToast={showToast} />
      </div>

      {toastMsg && (
        <div className="toast show" role="status">
          {toastMsg}
        </div>
      )}
    </>
  );
}
