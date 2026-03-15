'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Image as ImageIcon, Video, Check, Loader2, MapPin } from 'lucide-react';
import { plotFormSchema, type PlotFormValues } from '@/lib/validations/plot';
import { createPlot } from '@/lib/actions/plot.actions';
import { toast } from 'sonner';

export default function AddPlotForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [advantageInput, setAdvantageInput] = useState('');

  const form = useForm<PlotFormValues>({
    resolver: zodResolver(plotFormSchema),
    defaultValues: {
      title: '',
      description: '',
      mediaType: 'images',
      images: [],
      youtubeUrl: '',
      sizeAcres: 0,
      approvalStatus: 'Clear Title',
      landmarks: [{ name: '', distance: '' }],
      advantages: [],
      isFeatured: false,
      location: '',
      availability: 'Available',
    },
  });

  const { control, handleSubmit, watch, setValue, formState: { errors } } = form;
  
  const { fields: landmarkFields, append: appendLandmark, remove: removeLandmark } = useFieldArray({
    control,
    name: 'landmarks',
  });

  const mediaType = watch('mediaType');
  const advantages = watch('advantages');
  const isFeatured = watch('isFeatured');

  const addAdvantage = (e: React.KeyboardEvent<HTMLInputElement> | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    if (advantageInput.trim() && !advantages.includes(advantageInput.trim())) {
      setValue('advantages', [...advantages, advantageInput.trim()], { shouldValidate: true });
      setAdvantageInput('');
    }
  };

  const removeAdvantage = (index: number) => {
    const newAdvantages = [...advantages];
    newAdvantages.splice(index, 1);
    setValue('advantages', newAdvantages, { shouldValidate: true });
  };

  const onSubmit = async (data: PlotFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await createPlot(data);
      
      if (result.success) {
        toast.success('Plot Published', {
          description: 'The plot has been successfully added to the database.',
        });
        form.reset();
      } else {
        toast.error('Failed to Publish', {
          description: result.error || 'Something went wrong.',
        });
      }
    } catch (error) {
      toast.error('Error', {
        description: 'An unexpected error occurred.',
      });
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Glassmorphism classes
  const glassCard = 'bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-2xl p-6 md:p-8';
  const glassInput = 'w-full bg-white/50 backdrop-blur-md border border-gray-200/50 rounded-xl px-4 py-3 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/50 transition-all duration-300';
  const labelClass = 'block text-sm font-semibold text-[#1A2B48] mb-2';
  const errorClass = 'text-red-500 text-xs mt-1 font-medium';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-4xl mx-auto w-full"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Basic Information */}
        <div className={glassCard}>
          <h2 className="text-2xl font-bold text-[#1A2B48] mb-6 flex items-center gap-2">
            <MapPin className="text-[#C5A059]" /> Basic Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className={labelClass}>Plot Title</label>
              <input 
                {...form.register('title')} 
                className={glassInput} 
                placeholder="e.g. Premium Lakeview Plot" 
              />
              {errors.title && <p className={errorClass}>{errors.title.message}</p>}
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea 
                {...form.register('description')} 
                rows={4}
                className={`${glassInput} resize-none`} 
                placeholder="Describe the highlighting features of the plot..." 
              />
              {errors.description && <p className={errorClass}>{errors.description.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Location (City, Area)</label>
              <input 
                {...form.register('location')} 
                className={glassInput} 
                placeholder="e.g. North Bangalore" 
              />
              {errors.location && <p className={errorClass}>{errors.location.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Size (Acres)</label>
              <input 
                type="number"
                step="0.01"
                {...form.register('sizeAcres', { valueAsNumber: true })} 
                className={glassInput} 
                placeholder="e.g. 2.5" 
              />
              {errors.sizeAcres && <p className={errorClass}>{errors.sizeAcres.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Approval Status</label>
              <select {...form.register('approvalStatus')} className={glassInput}>
                <option value="Clear Title">Clear Title</option>
                <option value="RUDA">RUDA</option>
                <option value="DTCP">DTCP</option>
              </select>
              {errors.approvalStatus && <p className={errorClass}>{errors.approvalStatus.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Price (Optional)</label>
              <input 
                type="number"
                {...form.register('price', { valueAsNumber: true })} 
                className={glassInput} 
                placeholder="e.g. 15000000" 
              />
            </div>
            
            <div className="col-span-1 md:col-span-2 flex justify-between items-center p-4 bg-white/40 rounded-xl border border-white/50 mt-2">
              <div>
                <h3 className="font-semibold text-[#1A2B48]">Featured Plot</h3>
                <p className="text-sm text-gray-500">Highlight this plot on the homepage</p>
              </div>
              <button
                type="button"
                onClick={() => setValue('isFeatured', !isFeatured, { shouldValidate: true })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${isFeatured ? 'bg-[#C5A059]' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isFeatured ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Media Section */}
        <div className={glassCard}>
          <h2 className="text-2xl font-bold text-[#1A2B48] mb-6">Media Gallery</h2>
          
          <div className="flex gap-4 mb-6 p-1 bg-gray-100/50 rounded-xl w-fit border border-white/40 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setValue('mediaType', 'images')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all duration-300 font-medium ${mediaType === 'images' ? 'bg-white text-[#1A2B48] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <ImageIcon className="w-4 h-4" /> Images
            </button>
            <button
              type="button"
              onClick={() => setValue('mediaType', 'youtube')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all duration-300 font-medium ${mediaType === 'youtube' ? 'bg-white text-[#1A2B48] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Video className="w-4 h-4" /> YouTube Video
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mediaType === 'youtube' ? (
              <motion.div
                key="youtube"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <label className={labelClass}>YouTube URL (Virtual Tour)</label>
                <input 
                  {...form.register('youtubeUrl')} 
                  className={glassInput} 
                  placeholder="https://youtube.com/watch?v=..." 
                />
                {errors.youtubeUrl && <p className={errorClass}>{errors.youtubeUrl.message}</p>}
              </motion.div>
            ) : (
              <motion.div
                key="images"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="border-2 border-dashed border-[#C5A059]/30 rounded-2xl p-10 text-center bg-white/30 hover:bg-white/40 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-105 transition-transform">
                    <ImageIcon className="text-[#C5A059] w-8 h-8" />
                  </div>
                  <p className="text-[#1A2B48] font-medium">Click to upload or drag & drop</p>
                  <p className="text-gray-500 text-sm mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Lists Section */}
        <div className={glassCard}>
          <h2 className="text-2xl font-bold text-[#1A2B48] mb-6">Location & Highlights</h2>
          
          <div className="mb-8">
            <div className="flex justify-between items-end mb-4">
              <label className={`${labelClass} mb-0`}>Nearby Landmarks</label>
              <button
                type="button"
                onClick={() => appendLandmark({ name: '', distance: '' })}
                className="text-sm font-medium text-[#C5A059] flex items-center gap-1 hover:text-[#a38040] transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Landmark
              </button>
            </div>
            
            <div className="space-y-3">
              <AnimatePresence>
                {landmarkFields.map((field, index) => (
                  <motion.div 
                    key={field.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3 items-start"
                  >
                    <div className="flex-1">
                      <input
                        {...form.register(`landmarks.${index}.name`)}
                        className={glassInput}
                        placeholder="e.g. City Park"
                      />
                      {errors?.landmarks?.[index]?.name && <p className={errorClass}>{errors.landmarks[index]?.name?.message}</p>}
                    </div>
                    <div className="w-1/3">
                      <input
                        {...form.register(`landmarks.${index}.distance`)}
                        className={glassInput}
                        placeholder="e.g. 500m"
                      />
                      {errors?.landmarks?.[index]?.distance && <p className={errorClass}>{errors.landmarks[index]?.distance?.message}</p>}
                    </div>
                    {landmarkFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLandmark(index)}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors mt-0 border border-red-100/50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {errors.landmarks && !Array.isArray(errors.landmarks) && <p className={errorClass}>{errors.landmarks.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Location Advantages</label>
            <div className="relative flex gap-3">
              <input
                type="text"
                value={advantageInput}
                onChange={(e) => setAdvantageInput(e.target.value)}
                onKeyDown={addAdvantage}
                className={glassInput}
                placeholder="e.g. Peaceful Green Environment (Press Enter to add)"
              />
              <button 
                type="button"
                onClick={addAdvantage}
                className="px-5 bg-[#1A2B48] text-white rounded-xl hover:bg-[#111e36] transition-colors font-medium hover:-translate-y-0.5 duration-300 transform"
              >
                Add
              </button>
            </div>
            {errors.advantages && <p className={errorClass}>{errors.advantages.message}</p>}
            
            <div className="flex flex-wrap gap-2 mt-4">
              <AnimatePresence>
                {advantages.map((adv, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A2B48]/5 border border-[#1A2B48]/10 text-[#1A2B48] text-sm font-medium backdrop-blur-sm shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                    {adv}
                    <button
                      type="button"
                      onClick={() => removeAdvantage(index)}
                      className="ml-1 text-[#1A2B48]/50 hover:text-red-500 transition-colors focus:outline-none"
                    >
                      &times;
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Submit */}
        <motion.div 
          className="flex justify-end gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <button
            type="button"
            className="px-6 py-3 rounded-xl font-semibold text-[#1A2B48] bg-white border border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#1A2B48] to-[#2a4572] hover:shadow-lg hover:shadow-[#1A2B48]/20 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Saving...
              </>
            ) : (
              'Publish Plot'
            )}
          </button>
        </motion.div>
        
      </form>
    </motion.div>
  );
}
