"use client";

import { useState, useEffect } from "react";
import { Send, MessageCircle, Link2, Check, Share2 } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState(url);

  // Если url относительный — добавим origin
  useEffect(() => {
    if (url.startsWith("http")) {
      setShareUrl(url);
    } else {
      setShareUrl(`${window.location.origin}${url}`);
    }
  }, [url]);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const links = {
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    vk: `https://vk.com/share.php?url=${encodedUrl}&title=${encodedTitle}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback для старых браузеров
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
      } catch {
        // пользователь отменил
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Share2 size={16} />
        <span>Поделиться</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={links.telegram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-graphite hover:bg-[#229ED9]/10 hover:border-[#229ED9]/40 hover:text-[#229ED9] transition-colors"
          title="Поделиться в Telegram"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
          Telegram
        </a>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-graphite hover:bg-[#25D366]/10 hover:border-[#25D366]/40 hover:text-[#25D366] transition-colors"
          title="Поделиться в WhatsApp"
        >
          <MessageCircle size={16} />
          WhatsApp
        </a>
        <a
          href={links.vk}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-graphite hover:bg-[#0077FF]/10 hover:border-[#0077FF]/40 hover:text-[#0077FF] transition-colors"
          title="Поделиться во ВКонтакте"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.575 2.389 7.505 2.389z" />
          </svg>
          ВКонтакте
        </a>
        <button
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
            copied
              ? "bg-green-50 border-green-300 text-green-700"
              : "border-gray-200 text-graphite hover:bg-brand-50 hover:border-brand-300 hover:text-brand-500"
          }`}
          title="Скопировать ссылку"
        >
          {copied ? <Check size={16} /> : <Link2 size={16} />}
          {copied ? "Скопировано" : "Скопировать"}
        </button>
        {/* Нативная кнопка "Поделиться" — только на мобильных (iOS/Android) */}
        <button
          onClick={handleNativeShare}
          className="sm:hidden inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-graphite hover:bg-brand-50 hover:border-brand-300 hover:text-brand-500 transition-colors"
          title="Поделиться"
        >
          <Share2 size={16} />
          Ещё
        </button>
      </div>
    </div>
  );
}