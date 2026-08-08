import React, { useState, useRef } from 'react';
import { Copy, Check, Download, FileCode, Info, ExternalLink, Sparkles, CheckCircle2, FileText, ArrowDownToLine, Github, HardDrive, ShieldCheck } from 'lucide-react';
import { generateBloggerXml } from '../utils/generateBloggerXml';
import { generateGitHubPagesHtml } from '../utils/generateGitHubPagesHtml';
import { SiteSettings } from '../types';

interface XmlGeneratorModalProps {
  settings: SiteSettings;
}

export const XmlGeneratorModal: React.FC<XmlGeneratorModalProps> = ({ settings }) => {
  const [activePlatform, setActivePlatform] = useState<'blogger' | 'github'>('blogger');
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const xmlCode = generateBloggerXml(settings);
  const githubHtmlCode = generateGitHubPagesHtml(settings);

  const activeCode = activePlatform === 'blogger' ? xmlCode : githubHtmlCode;
  const fileName = activePlatform === 'blogger' ? 'viral-videos-blogger-theme.xml' : 'index.html';

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleCopy = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(activeCode);
      } else if (textareaRef.current) {
        textareaRef.current.select();
        document.execCommand('copy');
      }
      setCopied(true);
      showToast(`✅ সম্পূর্ণ ${activePlatform === 'blogger' ? 'XML' : 'index.html'} কোড কপি হয়েছে!`);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      handleSelectAll();
    }
  };

  const handleSelectAll = () => {
    if (textareaRef.current) {
      textareaRef.current.select();
      textareaRef.current.setSelectionRange(0, 999999);
      showToast('📋 সব কোড সিলেক্ট হয়েছে! এবার কপি করুন।');
    }
  };

  const handleDownloadXml = () => {
    try {
      const blob = new Blob([xmlCode], { type: 'application/xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'viral-videos-blogger-theme.xml';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📥 .XML ফাইল ডাউনলোড শুরু হয়েছে!');
    } catch (e) {
      window.open('/api/download-theme.xml', '_blank');
    }
  };

  const handleDownloadTxt = () => {
    try {
      const blob = new Blob([xmlCode], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'viral-videos-blogger-theme.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📄 .TXT ফাইল ডাউনলোড শুরু হয়েছে!');
    } catch (e) {
      window.open('/api/download-theme.txt', '_blank');
    }
  };

  const handleDownloadGitHubHtml = () => {
    try {
      const blob = new Blob([githubHtmlCode], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'index.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📥 GitHub Pages এর জন্য index.html ডাউনলোড শুরু হয়েছে!');
    } catch (e) {
      window.open('/api/download-github-pages.html', '_blank');
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto pb-24 animate-fadeIn">

      {/* Platform Switcher Tabs */}
      <div className="flex items-center gap-2 mb-4 bg-[#11121a] p-1.5 rounded-2xl border border-[#232434]">
        <button
          onClick={() => setActivePlatform('blogger')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
            activePlatform === 'blogger'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950'
              : 'text-gray-400 hover:text-white hover:bg-[#181a28]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-300" />
          <span>Blogger থিম কোড (XML / TXT)</span>
        </button>

        <button
          onClick={() => setActivePlatform('github')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
            activePlatform === 'github'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-950'
              : 'text-gray-400 hover:text-white hover:bg-[#181a28]'
          }`}
        >
          <Github className="w-4 h-4 text-purple-300" />
          <span>GitHub Pages কোড (index.html)</span>
        </button>
      </div>

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#101322] to-slate-900 p-5 rounded-2xl border border-emerald-500/40 mb-6 shadow-2xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {activePlatform === 'blogger'
                  ? '১০০% কাজ করা ভ্যালিড ব্লগারের XML টেমপ্লেট'
                  : '১০০% ফ্রি হস্টিং! GitHub Pages ওয়েবসাইট কোড'}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">
              {activePlatform === 'blogger'
                ? 'ব্লগারের জন্য রেস্পন্সিভ মোবাইল থিম'
                : 'GitHub Pages এ ফ্রি পাবলিশ করার জন্য index.html'}
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed max-w-xl">
              {activePlatform === 'blogger' ? (
                <>যদি সরাসরি ফাইল আপলোডে কোনো সমস্যা হয়, তবে <strong className="text-emerald-400">"১-ক্লিকে কোড কপি"</strong> বাটন দিয়ে কোডটি কপি করে ব্লগারের <strong className="text-white">Theme &gt; Edit HTML</strong> এ পেস্ট করুন। এটি ১০০% কাজ করবে!</>
              ) : (
                <>এই <strong className="text-purple-400">index.html</strong> ফাইলটি ডাউনলোড করে আপনার GitHub রিফ্রিজিটরিতে আপলোড করে GitHub Pages অন করলেই ওয়েবসাইটটি ফ্রিতে লাইভ হয়ে যাবে!</>
              )}
            </p>
          </div>

          {/* Action Buttons Stack */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="col-span-2 sm:col-span-1 bg-[#10b981] hover:bg-[#059669] text-white px-4 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/50 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'কপি হয়েছে!' : '১-ক্লিকে কোড কপি'}</span>
            </button>

            {activePlatform === 'blogger' ? (
              <>
                {/* XML Download */}
                <a
                  href="/api/download-theme.xml"
                  download="viral-videos-blogger-theme.xml"
                  target="_blank"
                  onClick={handleDownloadXml}
                  className="bg-[#ff0033] hover:bg-[#e0002d] text-white px-3.5 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-red-900/50 transition-all active:scale-95 text-center"
                >
                  <Download className="w-4 h-4" />
                  <span>.XML ডাউনলোড</span>
                </a>

                {/* TXT Download */}
                <a
                  href="/api/download-theme.txt"
                  download="viral-videos-blogger-theme.txt"
                  target="_blank"
                  onClick={handleDownloadTxt}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-3.5 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-purple-900/50 transition-all active:scale-95 text-center"
                >
                  <FileText className="w-4 h-4" />
                  <span>.TXT ডাউনলোড</span>
                </a>
              </>
            ) : (
              /* GitHub Pages Download */
              <a
                href="/api/download-github-pages.html"
                download="index.html"
                target="_blank"
                onClick={handleDownloadGitHubHtml}
                className="col-span-2 sm:col-span-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-purple-900/50 transition-all active:scale-95 text-center"
              >
                <Download className="w-4 h-4" />
                <span>index.html ডাউনলোড</span>
              </a>
            )}

            {/* New Tab View */}
            <a
              href={activePlatform === 'blogger' ? "/api/raw-theme.xml" : "/api/github-index.html"}
              target="_blank"
              rel="noreferrer"
              className="col-span-2 sm:col-span-1 bg-[#1a1c29] hover:bg-[#25283a] text-gray-200 hover:text-white px-3.5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border border-[#30334a] transition-all"
            >
              <ExternalLink className="w-4 h-4 text-emerald-400" />
              <span>নতুন ট্যাবে দেখুন</span>
            </a>
          </div>
        </div>
      </div>

      {/* Select All Toolbar */}
      <div className="flex items-center justify-between bg-[#151620] px-4 py-2.5 rounded-t-2xl border border-[#232434] border-b-0 text-xs">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-[#ff0033]" />
          <span className="font-bold text-gray-200">{fileName}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSelectAll}
            className="text-[11px] bg-[#222434] hover:bg-[#2e3046] text-emerald-400 font-bold px-3 py-1 rounded-lg border border-emerald-500/20 transition-colors"
          >
            সব সিলেক্ট করুন
          </button>
          <button
            onClick={handleCopy}
            className="text-[11px] bg-[#10b981] hover:bg-[#059669] text-white font-bold px-3 py-1 rounded-lg transition-colors"
          >
            কপি (Copy)
          </button>
        </div>
      </div>

      {/* Selectable Textarea Box */}
      <div className="bg-[#0b0c10] rounded-b-2xl border border-[#232434] overflow-hidden shadow-2xl mb-6">
        <textarea
          ref={textareaRef}
          readOnly
          value={activeCode}
          onClick={handleSelectAll}
          className="w-full h-80 p-4 bg-[#08090d] text-emerald-400/90 font-mono text-[11px] leading-relaxed outline-none resize-y border-none select-all"
          spellCheck={false}
        />
      </div>

      {/* Video Max Size / MB Limits Card */}
      <div className="bg-[#12131f] border border-amber-500/30 rounded-2xl p-5 mb-6 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-2">
          <HardDrive className="w-5 h-5 text-amber-400" />
          <span>ওয়েবসাইটে সর্বোচ্চ কত MB এর ভিডিও আপলোড করা যাবে?</span>
        </div>
        <div className="text-xs text-gray-300 space-y-2 leading-relaxed">
          <p>
            ১. <strong className="text-amber-300">ভিডিও লিঙ্ক ব্যবহার (রানিং সিস্টেম):</strong> এডমিন প্যানেলে যখন ভিডিওর <strong className="text-white">MP4 লিঙ্ক বা ফাইল লিঙ্ক</strong> দিবেন, তখন <strong className="text-emerald-400 font-extrabold">কোনো সাইজ লিমিট নেই (Unlimited MB)</strong>! আপনি ৫০০ MB, ১ GB বা ২ GB এর HD চলচ্চিত্র বা ভিডিও ক্লিপ অনায়াসে স্ট্রিম করতে পারবেন।
          </p>
          <p>
            ২. <strong className="text-amber-300">সরাসরি ব্রাউজার ফাইল মেমোরি:</strong> সরাসরি ব্রাউজার লোকাল স্টোরেজে ফাইল রাখলে ব্রাউজারের লিমিট অনুযায়ী প্রায় <strong className="text-white font-bold">5 MB - 10 MB</strong> ধারণক্ষমতা থাকে। তাই সব সময় গুগল ড্রাইভ, ক্লাউডিনারি বা ক্যাটবক্স এর সরাসরি MP4 লিংক ব্যবহার করার পরামর্শ দেওয়া হচ্ছে।
          </p>
          <p>
            ৩. <strong className="text-amber-300">GitHub Releases সিক্রেট ট্রিক:</strong> GitHub এ প্রতিটি ভিডিও রিলিজের ফাইল সাইজ লিমিট থাকে <strong className="text-purple-400 font-bold">২ GB (2,000 MB)</strong>। আপনি সেখানে ভিডিও আপলোড করে লিঙ্কটি এডমিন প্যানেলে বসিয়ে দিতে পারেন!
          </p>
        </div>
      </div>

      {/* Installation Method Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {activePlatform === 'blogger' ? (
          <>
            {/* Blogger Method 1 */}
            <div className="bg-[#12131a] rounded-2xl border border-emerald-500/30 p-4 text-gray-300">
              <h3 className="text-sm font-bold text-emerald-400 mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>পদ্ধতি ১: সরাসরি Edit HTML পেস্ট (১০০% কাজ করবে)</span>
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>উপরে থাকা <strong className="text-emerald-400">"১-ক্লিকে কোড কপি"</strong> বাটনে ক্লিক করুন।</li>
                <li>আপনার <a href="https://www.blogger.com" target="_blank" rel="noreferrer" className="text-emerald-400 underline font-bold">Blogger Dashboard</a> &gt; <strong className="text-white">Theme</strong> এ যান।</li>
                <li><strong className="text-white">Customize</strong> এর পাশের অ্যারোতে (▼) চাপ দিয়ে <strong className="text-white">Edit HTML</strong> এ যান।</li>
                <li>আগের সব কোড মুছে ফেলে এই কোডটি পেস্ট (Paste) করুন এবং উপরে <strong className="text-emerald-400">Save (💾)</strong> আইকনে চাপ দিন।</li>
              </ol>
            </div>

            {/* Blogger Method 2 */}
            <div className="bg-[#12131a] rounded-2xl border border-[#232434] p-4 text-gray-300">
              <h3 className="text-sm font-bold text-purple-400 mb-2 flex items-center gap-2">
                <ArrowDownToLine className="w-4 h-4 text-purple-400" />
                <span>পদ্ধতি ২: ফাইল আপলোড (Restore Option)</span>
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>উপরে থাকা <strong className="text-red-400">".XML ডাউনলোড"</strong> অথবা <strong className="text-purple-400">".TXT ডাউনলোড"</strong> বাটনে ক্লিক করুন।</li>
                <li>Blogger Dashboard &gt; <strong className="text-white">Theme</strong> এ যান।</li>
                <li><strong className="text-white">Customize</strong> এর পাশের অ্যারোতে (▼) চাপ দিয়ে <strong className="text-white">Restore</strong> অপশন নির্বাচন করুন।</li>
                <li>ডাউনলোড হওয়া <strong className="text-white">viral-videos-blogger-theme.xml</strong> ফাইলটি সিলেক্ট করে দিন।</li>
              </ol>
            </div>
          </>
        ) : (
          /* GitHub Pages Setup Guide */
          <div className="col-span-2 bg-[#12131a] rounded-2xl border border-purple-500/30 p-5 text-gray-300">
            <h3 className="text-sm font-bold text-purple-400 mb-3 flex items-center gap-2">
              <Github className="w-5 h-5 text-purple-400" />
              <span>GitHub Pages এ ওয়েবসাইট ১০০% পাবলিশ করার ধাপসমূহ:</span>
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-xs text-gray-200 leading-relaxed">
              <li>উপরে থাকা <strong className="text-purple-400 font-extrabold">"index.html ডাউনলোড"</strong> বাটনে ক্লিক করে ফাইলটি ফোনে/কম্পিউটারে সেভ করুন।</li>
              <li>আপনার <a href="https://github.com" target="_blank" rel="noreferrer" className="text-purple-400 underline font-bold">GitHub Account</a> এ লগইন করুন এবং একটি নতুন <strong className="text-white font-bold">Repository</strong> তৈরি করুন (যেমন: <code className="bg-[#1e1f2e] px-2 py-0.5 rounded text-emerald-300">desi-movie</code>)।</li>
              <li>Repository টি <strong className="text-white font-bold">Public</strong> নির্বাচন করে <strong className="text-white font-bold">Create repository</strong> তে চাপ দিন।</li>
              <li><strong className="text-white font-bold">Upload an existing file</strong> নির্বাচন করে ডাউনলোড করা <strong className="text-emerald-400 font-bold">index.html</strong> ফাইলটি ড্র্যাগ/আপলোড করে <strong className="text-white font-bold">Commit changes</strong> করুন।</li>
              <li>এরপর আপনার Repository এর <strong className="text-white font-bold">Settings &gt; Pages</strong> অপশনে যান।</li>
              <li><strong className="text-white font-bold">Branch</strong> নির্বাচন করুন <strong className="text-emerald-400 font-bold">main</strong> এবং <strong className="text-white font-bold">Save</strong> এ চাপ দিন।</li>
              <li>১-২ মিনিটের মধ্যে আপনার নিজস্ব ওয়েবসাইট লিংক তৈরি হয়ে যাবে! (যেমন: <code className="bg-[#1e1f2e] px-2 py-0.5 rounded text-purple-300">https://yourusername.github.io/desi-movie/</code>)</li>
            </ol>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-slate-900 text-emerald-300 px-5 py-3 rounded-full border border-emerald-500/50 text-xs font-bold shadow-2xl flex items-center gap-2.5 z-50 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
