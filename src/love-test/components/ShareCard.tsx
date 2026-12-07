import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { shareResultMessage, shareResultLink } from '../lib/toss';
import { logEvent } from '../lib/toss';

interface ShareCardProps {
  resultRef?: React.RefObject<HTMLDivElement>;
}

const ShareCard: React.FC<ShareCardProps> = ({ resultRef }) => {
  const [copied, setCopied] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const { t } = useLanguage();

  const getShareUrl = async (): Promise<string> => {
    const tossLink = await shareResultLink('intoss://love-type-16', 'https://lovetype.tossquiz.com/tarot/00-TheFool.webp');
    return tossLink || window.location.href;
  };

  const handleCopy = async () => {
    const url = await getShareUrl();
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    logEvent('share_click');
    const shareUrl = await getShareUrl();
    const message = `${t('share_title')}\n${t('share_text')}\n${shareUrl}`;
    const shared = await shareResultMessage(message);
    if (shared) return;
    if (navigator.share) {
      navigator.share({
        title: t('share_title'),
        text: t('share_text'),
        url: shareUrl,
      }).catch(console.error);
    } else {
      handleCopy();
      alert(t('share_fallback_alert'));
    }
  };

  const generatePdf = async (): Promise<Blob | null> => {
    const target = resultRef?.current || document.querySelector('.result-content') as HTMLElement;
    if (!target) return null;

    try {
      const canvas = await html2canvas(target, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = pdfHeight;
      let position = 0;
      const pageHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = -(pdfHeight - heightLeft);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;
      }

      return pdf.output('blob');
    } catch {
      return null;
    }
  };

  const handlePdfDownload = async () => {
    setPdfGenerating(true);
    try {
      const blob = await generatePdf();
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'love-type-result.pdf';
        a.click();
        URL.revokeObjectURL(url);
      } else {
        alert(t('pdf_error'));
      }
    } catch {
      alert(t('pdf_error'));
    } finally {
      setPdfGenerating(false);
    }
  };

  const handleEmailShare = async () => {
    setPdfGenerating(true);
    const mailUrl = await getShareUrl();
    try {
      const blob = await generatePdf();
      if (blob) {
        // Try Web Share API with file attachment first
        const file = new File([blob], 'love-type-result.pdf', { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: t('share_title'),
            text: t('share_text'),
            files: [file],
          });
        } else {
          // Fallback: mailto with link
          const subject = encodeURIComponent(t('share_title'));
          const body = encodeURIComponent(`${t('share_text')}\n\n${mailUrl}`);
          window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
        }
      } else {
        // Fallback: mailto with link
        const subject = encodeURIComponent(t('share_title'));
        const body = encodeURIComponent(`${t('share_text')}\n\n${mailUrl}`);
        window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
      }
    } catch {
      const subject = encodeURIComponent(t('share_title'));
      const body = encodeURIComponent(`${t('share_text')}\n\n${mailUrl}`);
      window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
    } finally {
      setPdfGenerating(false);
    }
  };

  return (
    <div className="mt-8 bg-white/80 p-4 rounded-lg shadow-md">
      <h3 className="font-bold text-gray-700 mb-3">{t('share_card_title')}</h3>
      <div className="flex gap-3 justify-center flex-wrap">
        <button
          onClick={handleCopy}
          className="px-5 py-2 text-sm bg-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-300 transition"
        >
          {copied ? t('share_copied') : t('share_copy_link')}
        </button>
        <button
          onClick={handlePdfDownload}
          disabled={pdfGenerating}
          className="px-5 py-2 text-sm bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 transition disabled:opacity-50"
        >
          {pdfGenerating ? t('pdf_generating') : t('pdf_save')}
        </button>
        <button
          onClick={handleEmailShare}
          disabled={pdfGenerating}
          className="px-5 py-2 text-sm bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition disabled:opacity-50"
        >
          {t('email_share')}
        </button>
        <button
          onClick={handleShare}
          className="px-5 py-2 text-sm bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition"
        >
          {t('share_button')}
        </button>
      </div>
    </div>
  );
};

export default ShareCard;
