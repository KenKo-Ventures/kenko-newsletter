
import React, { useState, useRef, useEffect } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { generateNewsletter, ImageInput } from './services/geminiService';
import { uploadToR2 } from './services/s3Service';
import { NewsletterData } from './types';
import { Sparkles, Loader2, Copy, AlertCircle, Download, Globe, Key, Upload, Image as ImageIcon, X, Mail } from 'lucide-react';
import NewsletterView from './components/NewsletterView';
import EmailNewsletterView from './components/EmailNewsletterView';

const App: React.FC = () => {
  const [context, setContext] = useState('');
  const [contextImages, setContextImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [newsletterData, setNewsletterData] = useState<NewsletterData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean>(true);

  // Ref for export container (Arabic only)
  const exportRefAr = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkKey = async () => {
      const win = window as any;
      if (win.aistudio && win.aistudio.hasSelectedApiKey) {
        const has = await win.aistudio.hasSelectedApiKey();
        setHasApiKey(has);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    const win = window as any;
    if (win.aistudio && win.aistudio.openSelectKey) {
      await win.aistudio.openSelectKey();
      const has = await win.aistudio.hasSelectedApiKey();
      setHasApiKey(has);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setContextImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeImage = (index: number) => {
    setContextImages(prev => prev.filter((_, i) => i !== index));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Remove data:image/xxx;base64, prefix
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        } else {
          reject(new Error("Failed to convert file to base64"));
        }
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleGenerate = async () => {
    const win = window as any;
    if (!process.env.API_KEY && hasApiKey) {
      if (win.aistudio) {
        const has = await win.aistudio.hasSelectedApiKey();
        if (!has) {
          setHasApiKey(false);
          return;
        }
      } else {
        setError("API Key is missing from environment variables.");
        return;
      }
    }

    setLoading(true);
    setError(null);
    setStatusMessage('Preparing...');

    try {
      let preparedImages: ImageInput[] = [];

      if (contextImages.length > 0) {
        setStatusMessage(`Uploading ${contextImages.length} images to Cloudflare R2...`);

        // Upload images and convert to base64 in parallel
        const imagePromises = contextImages.map(async (file) => {
          // 1. Upload to R2 to get public URL
          const url = await uploadToR2(file);
          // 2. Convert to Base64 for Gemini analysis
          const base64 = await fileToBase64(file);

          return {
            inlineData: {
              data: base64,
              mimeType: file.type
            },
            url: url
          };
        });

        preparedImages = await Promise.all(imagePromises);
      }

      setStatusMessage('Analyzing content and generating report...');
      const data = await generateNewsletter(context, preparedImages);
      setNewsletterData(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate newsletter");
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  // Helper function to allow manual upload after generation (legacy support)
  const handleManualImageUpload = async (section: string, file: File) => {
    if (!newsletterData) return;
    setStatusMessage('Uploading image...');
    try {
      const url = await uploadToR2(file);
      const updatedData = { ...newsletterData };
      const setImg = (sec: any) => { if (sec) sec.imageUrl = url; };

      if (section === 'macroSnapshot') {
        setImg(updatedData.english.macroSnapshot);
        setImg(updatedData.arabic.macroSnapshot);
      } else if (section === 'startupSpotlight') {
        setImg(updatedData.english.startupSpotlight);
        setImg(updatedData.arabic.startupSpotlight);
      } else if (section === 'techTrends') {
        setImg(updatedData.english.techTrends);
        setImg(updatedData.arabic.techTrends);
      } else if (section === 'fundingTracker') {
        setImg(updatedData.english.fundingTracker);
        setImg(updatedData.arabic.fundingTracker);
      }
      setNewsletterData(updatedData);
    } catch (err: any) {
      setError("Failed to upload: " + err.message);
    } finally {
      setStatusMessage('');
    }
  };

  // Email-compatible HTML template (no scripts, inline styles, table-based layout)
  const createEmailHtmlTemplate = () => {
    if (!newsletterData) return '';

    const data = newsletterData.arabic;

    // Render the email component to static HTML
    const emailContent = renderToStaticMarkup(
      <EmailNewsletterView data={data} language="ar" />
    );

    return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="ar" dir="rtl">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="format-detection" content="telephone=no" />
  <title>تقرير كينكو الأسبوعي</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, Helvetica, sans-serif !important;}
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #000000; font-family: Arial, Helvetica, sans-serif;">
  ${emailContent}
</body>
</html>`;
  };

  // Website HTML template (with Tailwind scripts for rich styling)
  const createWebsiteHtmlTemplate = () => {
    if (!newsletterData || !exportRefAr.current) return '';

    const contentHtml = exportRefAr.current.innerHTML;

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>تقرير كينكو الأسبوعي</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anta&family=Cairo:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['Inter', 'sans-serif'],
              brand: ['Anta', 'sans-serif'],
              arabic: ['Cairo', 'sans-serif'],
            },
            colors: {
              kenko: {
                black: '#000000',
                white: '#FFFFFF',
                orange: '#f9a24f',
                coral: '#f26c55',
                red: '#ee4323',
                dark: '#0a0a0a',
                card: '#121212'
              }
            },
            backgroundImage: {
              'grid-pattern': "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
            }
          },
        },
      }
    </script>
    <style>
      body { background-color: #000000; color: #FFFFFF; }
      .grid-bg { background-size: 40px 40px; mask-image: linear-gradient(to bottom, transparent, 10%, white, 90%, transparent); }
    </style>
  </head>
  <body class="bg-kenko-black min-h-screen font-arabic">
    <div class="fixed inset-0 z-0 pointer-events-none opacity-20 grid-bg bg-grid-pattern"></div>
    <div class="relative z-10 max-w-5xl mx-auto py-12 px-4 space-y-12">
      ${contentHtml}
    </div>
  </body>
</html>`;
  };

  const downloadFile = (htmlContent: string, fileName: string) => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownload = () => {
    if (!newsletterData) return;

    const dateStr = new Date().toISOString().slice(0, 10);

    // Export Arabic Email version (for email clients)
    const emailHtml = createEmailHtmlTemplate();
    downloadFile(emailHtml, `KenKo-Newsletter-Email-AR-${dateStr}.html`);

    // Export Arabic Website version (with Tailwind scripts)
    setTimeout(() => {
      const websiteHtml = createWebsiteHtmlTemplate();
      downloadFile(websiteHtml, `KenKo-Newsletter-Website-AR-${dateStr}.html`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-kenko-black text-kenko-white font-sans selection:bg-kenko-orange selection:text-kenko-black">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 grid-bg bg-grid-pattern"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-brand text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-r from-kenko-white via-kenko-orange to-kenko-red bg-clip-text text-transparent mb-4">
            KenKo Generator
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Create insightful, disciplined, and professionally structured bilingual MENA innovation newsletters with AI.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-kenko-card border border-zinc-800 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
              <h2 className="font-brand text-2xl mb-4 text-kenko-orange">Configuration</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Week Context / Raw Notes
                  </label>
                  <textarea
                    className="w-full h-48 bg-black border border-zinc-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-kenko-orange focus:border-transparent outline-none transition-all resize-none placeholder-zinc-600"
                    placeholder="Paste raw links, notes, or specific topics. The AI will generate both English and Arabic versions automatically."
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                  />
                </div>

                {/* Attach Images Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Context Images
                  </label>
                  <input
                    type="file"
                    multiple
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept="image/*"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-3 bg-zinc-800 border border-zinc-700 hover:border-kenko-orange text-gray-300 hover:text-white rounded-xl transition-all flex items-center justify-center gap-2 border-dashed"
                  >
                    <Upload className="w-4 h-4" />
                    Attach Images for Analysis
                  </button>

                  {contextImages.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {contextImages.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-zinc-900 p-2 rounded-lg border border-zinc-800 text-sm">
                          <div className="flex items-center gap-2 overflow-hidden">
                            <ImageIcon className="w-4 h-4 text-kenko-orange shrink-0" />
                            <span className="truncate">{file.name}</span>
                          </div>
                          <button onClick={() => removeImage(idx)} className="text-gray-500 hover:text-red-500 p-1">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {!hasApiKey ? (
                  <button
                    onClick={handleSelectKey}
                    className="w-full py-4 bg-zinc-800 border border-kenko-orange text-kenko-orange rounded-xl font-brand font-bold text-lg hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Key className="w-5 h-5" />
                    Select API Key
                  </button>
                ) : (
                  <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-kenko-orange to-kenko-red rounded-xl font-brand font-bold text-black text-lg hover:brightness-110 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Report
                      </>
                    )}
                  </button>
                )}

                {statusMessage && (
                  <div className="p-3 bg-blue-900/20 border border-blue-500/50 rounded-xl flex items-center gap-3">
                    <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                    <p className="text-blue-200 text-xs">{statusMessage}</p>
                  </div>
                )}

                {error && (
                  <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-red-200 text-sm">{error}</p>
                  </div>
                )}

                <div className="mt-6 text-xs text-gray-500 border-t border-zinc-800 pt-4">
                  <p>Adheres to KenKo Brand Guidelines:</p>
                  <ul className="list-disc pl-4 mt-1 space-y-1">
                    <li>Bilingual Support (EN/AR)</li>
                    <li>R2 Image Storage Integration</li>
                    <li>Anta & Cairo Typography</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-2">
            {newsletterData ? (
              <div className="animate-fade-in flex flex-col h-full">
                <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
                  <h2 className="font-brand text-2xl text-white">معاينة النشرة</h2>

                  <div className="flex gap-2">
                    <button
                      className="flex items-center gap-2 text-sm bg-gradient-to-r from-kenko-orange to-kenko-red hover:brightness-110 text-black font-bold px-4 py-2 rounded-lg transition-all"
                      onClick={handleDownload}
                    >
                      <Mail className="w-4 h-4" /> تحميل النشرة (Email + Website)
                    </button>
                    <button
                      className="flex items-center gap-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-lg transition-colors border border-zinc-700"
                      onClick={() => navigator.clipboard.writeText(JSON.stringify(newsletterData, null, 2))}
                    >
                      <Copy className="w-4 h-4" /> JSON
                    </button>
                  </div>
                </div>

                <NewsletterView
                  data={newsletterData.arabic}
                  language="ar"
                  onUploadImage={handleManualImageUpload}
                />

                {/* Hidden Container for Website Export */}
                <div className="hidden">
                  <div ref={exportRefAr} id="export-ar">
                    <NewsletterView data={newsletterData.arabic} language="ar" />
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full min-h-[500px] border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-600">
                <Globe className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-brand text-xl">Ready to Generate</p>
                <p className="text-sm">Enter context and attach images to generate bilingual reports.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
