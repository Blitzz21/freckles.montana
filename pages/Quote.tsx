import React, { useState } from 'react';
import { DecorationType } from '../types';
import { Upload, Check, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

type QuoteFormData = {
  name: string;
  business: string;
  email: string;
  phone: string;
  decorationType: DecorationType;
  garmentType: string;
  quantity: string;
  dueDate: string;
  notes: string;
};

type InputFieldProps = {
  label: string;
  name: keyof QuoteFormData;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  error
}) => (
  <div className={`group ${error ? 'error-field' : ''}`}>
    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 group-hover:text-forest-600 transition-colors">
      {label} {required && <span className="text-forest-500">*</span>}
    </label>
    <div className="relative">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full py-4 bg-transparent border-b-2 focus:outline-none transition-all font-medium text-lg text-charcoal-900 placeholder-gray-300 ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-gray-200 focus:border-forest-600'
        }`}
        placeholder={placeholder}
        autoComplete="off"
      />
      {error && (
        <div className="absolute right-0 top-4 text-red-500 flex items-center gap-2">
          <span className="text-xs font-bold uppercase">{error}</span>
          <AlertCircle className="h-4 w-4" />
        </div>
      )}
    </div>
  </div>
);

interface FormErrors {
  [key: string]: string;
}

const Quote: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    business: '',
    email: '',
    phone: '',
    decorationType: DecorationType.ScreenPrinting,
    garmentType: '',
    quantity: '',
    dueDate: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileData, setFileData] = useState<{ filename: string; mimeType: string; content: string } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const QUOTE_ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT || '/api/quote';
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const ALLOWED_FILE_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp', 'application/pdf'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSubmitError(null);
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubmitError(null);

    if (file.size > MAX_FILE_BYTES) {
      setErrors(prev => ({ ...prev, attachment: 'Max file size is 5MB' }));
      setFileData(null);
      setFileName(null);
      return;
    }

    if (file.type && !ALLOWED_FILE_TYPES.includes(file.type)) {
      setErrors(prev => ({ ...prev, attachment: 'Upload PNG, JPG, SVG, WEBP, or PDF' }));
      setFileData(null);
      setFileName(null);
      return;
    }

    const base64 = await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const parts = result.split(',');
        resolve(parts.length > 1 ? parts[1] : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });

    if (!base64) {
      setErrors(prev => ({ ...prev, attachment: 'Could not read file' }));
      return;
    }

    setFileData({
      filename: file.name,
      mimeType: file.type || 'application/octet-stream',
      content: base64,
    });
    setFileName(file.name);
    setErrors(prev => {
      const { attachment, ...rest } = prev;
      return rest;
    });
  };

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.garmentType.trim()) newErrors.garmentType = "Required";
    if (!formData.quantity.trim()) {
      newErrors.quantity = "Required";
    } else if (!Number.isFinite(Number(formData.quantity)) || Number(formData.quantity) <= 0) {
      newErrors.quantity = "Enter a positive number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) {
      const firstError = document.querySelector('.error-field');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch(QUOTE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          quantity: Number(formData.quantity),
          attachment: fileData ?? undefined,
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok) {
        if (result?.errors) {
          setErrors(prev => ({ ...prev, ...result.errors }));
          const firstError = document.querySelector('.error-field');
          firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        throw new Error(result?.error || 'Unable to send quote right now.');
      }

      setRequestId(result?.messageId || null);
      setIsSuccess(true);
      window.scrollTo(0,0);
    } catch (err: any) {
      setSubmitError(err?.message || 'Unable to send quote right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-forest-900 px-6">
        <div className="bg-white p-12 md:p-20 max-w-2xl w-full text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-forest-500"></div>
          <div className="mb-10 flex justify-center">
            <div className="h-20 w-20 bg-forest-100 rounded-full flex items-center justify-center animate-bounce">
               <Check className="h-10 w-10 text-forest-600" />
            </div>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-bold uppercase text-charcoal-900 mb-6">Received</h2>
          <p className="text-gray-500 text-xl font-light mb-12">
            Thanks {formData.name}. We've got your details. Our team will review your project and email <span className="font-bold text-charcoal-900 border-b border-forest-500">{formData.email}</span> shortly.
          </p>
          <button 
            onClick={() => {
              setIsSuccess(false);
              setFormData({
                name: '', business: '', email: '', phone: '',
                decorationType: DecorationType.ScreenPrinting,
                garmentType: '', quantity: '', dueDate: '', notes: ''
              });
              setFileName(null);
              setFileData(null);
              setRequestId(null);
              setSubmitError(null);
              setErrors({});
            }}
            className="inline-block bg-charcoal-900 text-white px-10 py-4 font-display font-bold uppercase tracking-widest hover:bg-forest-600 transition-colors"
          >
            Start New Quote
          </button>
          {requestId && (
            <p className="text-xs text-gray-400 mt-4">Reference ID: {requestId}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="mb-20">
           <Link to="/" className="inline-flex items-center text-gray-400 hover:text-charcoal-900 mb-8 uppercase text-xs font-bold tracking-widest transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back Home
           </Link>
           <h1 className="font-display text-6xl md:text-8xl font-bold uppercase text-charcoal-900 mb-6 leading-[0.85]">
             Start Your <br/> <span className="text-forest-500">Project</span>
           </h1>
           <p className="text-xl text-gray-500 font-light max-w-2xl border-l-2 border-forest-100 pl-6 py-2">
             Tell us the details. We'll verify stock, check artwork, and get you pricing.
           </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-24" noValidate>
          
          {/* Section 1: Contact */}
          <section>
             <div className="flex items-end mb-12 border-b border-charcoal-100 pb-4">
                <span className="text-forest-600 font-bold text-lg mr-4">01</span>
                <h3 className="font-display text-3xl font-bold uppercase text-charcoal-900">Who are you?</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required error={errors.name} />
                <InputField label="Company / Org" name="business" value={formData.business} onChange={handleChange} placeholder="Acme Co." error={errors.business} />
                <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required error={errors.email} />
                <InputField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="(406) 000-0000" error={errors.phone} />
             </div>
          </section>

          {/* Section 2: Details */}
          <section>
             <div className="flex items-end mb-12 border-b border-charcoal-100 pb-4">
                <span className="text-forest-600 font-bold text-lg mr-4">02</span>
                <h3 className="font-display text-3xl font-bold uppercase text-charcoal-900">What do you need?</h3>
             </div>
             <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Decoration Method</label>
                      <select 
                        name="decorationType" 
                        value={formData.decorationType} 
                        onChange={handleChange}
                        className="w-full py-4 bg-transparent border-b-2 border-gray-200 focus:border-forest-600 focus:outline-none font-medium text-lg text-charcoal-900 appearance-none rounded-none"
                      >
                        {Object.values(DecorationType).map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                   </div>
                   <InputField label="Garment Type" name="garmentType" value={formData.garmentType} onChange={handleChange} placeholder="e.g. Richardson 112, Hoodies" required error={errors.garmentType} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <InputField label="Quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} placeholder="Total Units" required error={errors.quantity} />
                   <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Target Due Date</label>
                      <input 
                        type="date" 
                        name="dueDate" 
                        value={formData.dueDate} 
                        onChange={handleChange}
                        className="w-full py-4 bg-transparent border-b-2 border-gray-200 focus:border-forest-600 focus:outline-none font-medium text-lg text-charcoal-900 uppercase"
                      />
                   </div>
                </div>
             </div>
          </section>

          {/* Section 3: Uploads */}
          <section>
             <div className="flex items-end mb-12 border-b border-charcoal-100 pb-4">
                <span className="text-forest-600 font-bold text-lg mr-4">03</span>
                <h3 className="font-display text-3xl font-bold uppercase text-charcoal-900">Assets & Notes</h3>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className={`relative group ${errors.attachment ? 'error-field' : ''}`}>
                   <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Artwork File</label>
                   <div className="h-40 border-2 border-dashed border-gray-200 group-hover:border-forest-400 transition-colors flex flex-col items-center justify-center cursor-pointer bg-gray-50/50">
                      <input
                        type="file"
                        accept={ALLOWED_FILE_TYPES.join(',')}
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="h-8 w-8 text-gray-400 mb-2 group-hover:text-forest-600 transition-colors" />
                      <p className="text-sm font-bold text-charcoal-900">{fileName || "Drag & Drop or Click"}</p>
                      <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">PDF, PNG, JPG, SVG, WEBP (max 5MB)</p>
                   </div>
                   {errors.attachment && (
                     <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
                       <AlertCircle className="h-4 w-4" /> {errors.attachment}
                     </p>
                   )}
                </div>
                
                <div>
                   <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Extra Details</label>
                   <textarea 
                     name="notes" 
                     value={formData.notes} 
                     onChange={handleChange}
                     rows={4}
                     className="w-full bg-gray-50 border border-gray-200 p-4 focus:outline-none focus:border-forest-600 font-medium text-charcoal-900 placeholder-gray-400"
                     placeholder="Specific print locations, color codes, size breakdown..."
                   ></textarea>
                </div>
             </div>
          </section>

          {/* Footer Actions */}
          <div className="pt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
             {submitError && (
               <div className="flex items-center text-red-600 text-sm font-semibold">
                 <AlertCircle className="h-5 w-5 mr-2" />
                 <span>{submitError}</span>
               </div>
             )}
             <button 
               type="submit" 
               disabled={isSubmitting}
               className={`bg-charcoal-950 text-white px-16 py-6 font-display font-bold text-xl uppercase tracking-widest hover:bg-forest-600 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
             >
               {isSubmitting ? 'Processing...' : 'Submit Request'}
             </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Quote;
