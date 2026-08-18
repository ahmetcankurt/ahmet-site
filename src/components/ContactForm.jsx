import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import useMouseSpotlight from '../hooks/useMouseSpotlight';
import { profileData } from '../data/portfolioData';

export default function ContactForm() {
  const { ref, handleMouseMove } = useMouseSpotlight();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Lütfen tüm alanları doldurun.');
      setStatus('error');
      return;
    }

    // Check if API Key is configured
    if (!profileData.web3formsKey) {
      setErrorMessage(
        'E-posta gönderme servis anahtarı (Web3Forms Key) eksik! Lütfen web3forms.com adresinden ücretsiz bir anahtar alarak "src/data/portfolioData.js" dosyasındaki "web3formsKey" alanına ekleyin.'
      );
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: profileData.web3formsKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Yeni Portfolyo İletişim Formu Mesajı - ${formData.name}`
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setErrorMessage(result.message || 'Mesaj gönderilirken bir hata oluştu.');
        setStatus('error');
      }
    } catch (err) {
      setErrorMessage('Ağ hatası oluştu. Lütfen bağlantınızı kontrol edip tekrar deneyin.');
      setStatus('error');
    }
  };

  return (
    <div 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="group relative w-full p-8 sm:p-10 rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-md overflow-hidden shadow-2xl hover:border-slate-800/80 transition-all duration-300"
    >
      {/* Glow Spotlight Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(45, 212, 191, 0.06), transparent 80%)`
        }}
      />

      <div className="relative z-10">
        {status === 'success' ? (
          <div className="flex flex-col items-center text-center py-10 space-y-6 animate-fade-in">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-tr from-teal-500 to-emerald-500 rounded-full blur opacity-50 animate-pulse"></div>
              <div className="relative p-4 bg-teal-950/60 rounded-full border border-teal-500/30 text-teal-400">
                <CheckCircle className="w-12 h-12" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-display text-white">Mesajınız Gönderildi!</h3>
              <p className="text-slate-400 text-sm max-w-sm">
                Harika! Mesajınızı aldım. En kısa sürede belirttiğiniz e-posta adresi üzerinden size dönüş yapacağım.
              </p>
            </div>
            <button
              onClick={() => setStatus('idle')}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl text-sm font-semibold transition-all duration-200"
            >
              Yeni Mesaj Gönder
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-display text-white">Hızlı Mesaj Gönder</h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Aşağıdaki formu doldurarak benimle hızlıca iletişime geçebilirsiniz.
              </p>
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-3 p-4 bg-red-950/30 border border-red-500/20 text-red-400 rounded-2xl text-sm animate-shake">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>{errorMessage}</p>
              </div>
            )}

            <div className="space-y-4">
              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Adınız Soyadınız
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ahmet Yılmaz"
                  disabled={status === 'loading'}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-850 hover:border-slate-750 focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 rounded-2xl text-slate-200 placeholder-slate-600 focus:outline-none transition-all duration-200 text-sm disabled:opacity-50"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  E-Posta Adresiniz
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ornek@domain.com"
                  disabled={status === 'loading'}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-850 hover:border-slate-750 focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 rounded-2xl text-slate-200 placeholder-slate-600 focus:outline-none transition-all duration-200 text-sm disabled:opacity-50"
                />
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Projeniz veya iş birliği fırsatınız hakkında detaylar..."
                  disabled={status === 'loading'}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-850 hover:border-slate-750 focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 rounded-2xl text-slate-200 placeholder-slate-600 focus:outline-none transition-all duration-200 text-sm resize-none disabled:opacity-50"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:scale-[1.01] active:scale-[0.99] text-slate-950 font-bold rounded-2xl shadow-xl hover:shadow-teal-500/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 text-sm"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Mesajı İlet
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
