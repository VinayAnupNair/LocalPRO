import React, { useState } from 'react';

const STEPS = ['Property Details', 'Listing Info', 'Media & Marketing'];

const INITIAL_FORM = {
  address: '',
  city: '',
  state: 'TX',
  price: '',
  beds: '',
  baths: '',
  sqft: '',
  propertyType: 'Single Family',
  agentName: '',
  mlsNumber: '',
  targetGoLive: '',
  description: '',
  highlights: '',
  marketingChannels: [],
};

const PROPERTY_TYPES = ['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Land'];
const MARKETING_OPTIONS = ['Email', 'SMS', 'Social', 'MLS'];

export default function IntakeForm({ onSubmit, onCancel }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const toggleChannel = (ch) => {
    setForm((prev) => ({
      ...prev,
      marketingChannels: prev.marketingChannels.includes(ch)
        ? prev.marketingChannels.filter((c) => c !== ch)
        : [...prev.marketingChannels, ch],
    }));
  };

  const validateStep = () => {
    const errs = {};
    if (step === 0) {
      if (!form.address.trim()) errs.address = 'Required';
      if (!form.city.trim()) errs.city = 'Required';
      if (!form.price || Number(form.price) <= 0) errs.price = 'Enter a valid price';
      if (!form.beds || Number(form.beds) <= 0) errs.beds = 'Required';
      if (!form.baths || Number(form.baths) <= 0) errs.baths = 'Required';
    } else if (step === 1) {
      if (!form.agentName.trim()) errs.agentName = 'Required';
      if (!form.mlsNumber.trim()) errs.mlsNumber = 'Required';
      if (!form.targetGoLive) errs.targetGoLive = 'Required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = () => {
    if (!validateStep()) return;

    const listing = {
      id: `listing-${Date.now()}`,
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state,
      price: Number(form.price),
      beds: Number(form.beds),
      baths: Number(form.baths),
      sqft: form.sqft ? Number(form.sqft) : null,
      propertyType: form.propertyType,
      agentName: form.agentName.trim(),
      mlsNumber: form.mlsNumber.trim(),
      targetGoLive: form.targetGoLive,
      description: form.description.trim(),
      highlights: form.highlights
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean),
      marketingChannels: form.marketingChannels,
      stage: 'New Listing',
      stageHistory: [{ stage: 'New Listing', date: new Date().toISOString() }],
      automationLog: [],
      createdAt: new Date().toISOString(),
    };

    onSubmit(listing);
  };

  const inputClass = (field) =>
    `w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-gray-500 outline-none transition-all focus:ring-2 ${
      errors[field]
        ? 'ring-2 ring-red-500/50 bg-red-900/10 border border-red-500/30'
        : 'bg-navy-700/50 border border-navy-600 focus:ring-gold-500/30 focus:border-gold-500/50'
    }`;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2">
          New Listing Intake
        </h1>
        <p className="text-gray-400 text-sm">
          Complete the form to add a property to the pipeline
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {STEPS.map((label, idx) => (
          <React.Fragment key={label}>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  backgroundColor:
                    idx <= step ? 'rgba(201,168,76,0.2)' : 'rgba(36,48,68,0.6)',
                  color: idx <= step ? '#C9A84C' : '#6B7280',
                  border: `2px solid ${idx <= step ? '#C9A84C' : '#374151'}`,
                }}
              >
                {idx < step ? 'Done' : idx + 1}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  idx <= step ? 'text-gold-500' : 'text-gray-500'
                }`}
              >
                {label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className="w-12 h-px"
                style={{
                  backgroundColor: idx < step ? '#C9A84C' : '#374151',
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Form card */}
      <div className="glass-card p-6">
        {/* Step 1: Property Details */}
        {step === 0 && (
          <div className="space-y-4 animate-fade-in-up">
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              Property Details
            </h2>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Street Address *</label>
              <input
                className={inputClass('address')}
                value={form.address}
                onChange={(e) => update('address', e.target.value)}
              />
              {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">City *</label>
                <input
                  className={inputClass('city')}
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                />
                {errors.city && <p className="text-xs text-red-400 mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">State</label>
                <input
                  className={inputClass('state')}
                  value={form.state}
                  onChange={(e) => update('state', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Listing Price *</label>
              <input
                className={inputClass('price')}
                type="number"
                value={form.price}
                onChange={(e) => update('price', e.target.value)}
              />
              {errors.price && <p className="text-xs text-red-400 mt-1">{errors.price}</p>}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Beds *</label>
                <input
                  className={inputClass('beds')}
                  type="number"
                  value={form.beds}
                  onChange={(e) => update('beds', e.target.value)}
                />
                {errors.beds && <p className="text-xs text-red-400 mt-1">{errors.beds}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Baths *</label>
                <input
                  className={inputClass('baths')}
                  type="number"
                  value={form.baths}
                  onChange={(e) => update('baths', e.target.value)}
                />
                {errors.baths && <p className="text-xs text-red-400 mt-1">{errors.baths}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Sq Ft</label>
                <input
                  className={inputClass('sqft')}
                  type="number"
                  value={form.sqft}
                  onChange={(e) => update('sqft', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Property Type</label>
              <select
                className={inputClass('propertyType')}
                value={form.propertyType}
                onChange={(e) => update('propertyType', e.target.value)}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t} style={{ backgroundColor: '#1A2235' }}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Listing Info */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in-up">
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              Listing Information
            </h2>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Agent Name *</label>
              <input
                className={inputClass('agentName')}
                value={form.agentName}
                onChange={(e) => update('agentName', e.target.value)}
              />
              {errors.agentName && <p className="text-xs text-red-400 mt-1">{errors.agentName}</p>}
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">MLS Number *</label>
              <input
                className={inputClass('mlsNumber')}
                value={form.mlsNumber}
                onChange={(e) => update('mlsNumber', e.target.value)}
              />
              {errors.mlsNumber && <p className="text-xs text-red-400 mt-1">{errors.mlsNumber}</p>}
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Target Go-Live Date *</label>
              <input
                className={inputClass('targetGoLive')}
                type="date"
                value={form.targetGoLive}
                onChange={(e) => update('targetGoLive', e.target.value)}
              />
              {errors.targetGoLive && (
                <p className="text-xs text-red-400 mt-1">{errors.targetGoLive}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Property Description</label>
              <textarea
                className={`${inputClass('description')} resize-none`}
                rows={4}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 3: Media & Marketing */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in-up">
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              Media & Marketing
            </h2>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Listing Highlights</label>
              <input
                className={inputClass('highlights')}
                value={form.highlights}
                onChange={(e) => update('highlights', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2">
                Preferred Marketing Channels
              </label>
              <div className="flex flex-wrap gap-2">
                {MARKETING_OPTIONS.map((ch) => {
                  const active = form.marketingChannels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className="text-sm px-4 py-2 rounded-lg font-medium transition-all"
                      style={{
                        backgroundColor: active
                          ? 'rgba(201,168,76,0.15)'
                          : 'rgba(36,48,68,0.4)',
                        color: active ? '#C9A84C' : '#9CA3AF',
                        border: `1px solid ${
                          active ? 'rgba(201,168,76,0.4)' : 'rgba(55,65,81,0.6)'
                        }`,
                      }}
                    >
                      {active ? 'On ' : ''}{ch}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-navy-600">
          <div>
            {step > 0 ? (
              <button
                onClick={handleBack}
                className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2"
              >
                Back
              </button>
            ) : (
              <button
                onClick={onCancel}
                className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2"
              >
                Cancel
              </button>
            )}
          </div>
          <div>
            {step < STEPS.length - 1 ? (
              <button
                onClick={handleNext}
                className="text-sm font-semibold px-6 py-2.5 rounded-lg transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #B8953E)',
                  color: '#0A0F1E',
                }}
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="text-sm font-semibold px-6 py-2.5 rounded-lg transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #B8953E)',
                  color: '#0A0F1E',
                }}
              >
                Submit Listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
