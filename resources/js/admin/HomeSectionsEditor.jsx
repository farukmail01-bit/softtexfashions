import React, { useState } from 'react';
import {
  Award,
  CheckCircle,
  Factory,
  Globe,
  Image as ImageIcon,
  Layers,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { HOME_DEFAULTS } from '../data/homeDefaults';

function resolvePreview(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/') || path.startsWith('data:')) {
    return path;
  }
  return `/${path}`;
}

function ImageField({ label, value, onChange, onPick, placeholder = 'images/...' }) {
  const previewSrc = resolvePreview(value);
  return (
    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
      <label className="text-[11px] font-bold text-slate-700 block">{label}</label>
      <div className="flex items-center gap-2">
        {previewSrc ? (
          <div className="w-12 h-10 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0">
            <img
              src={previewSrc}
              alt={label}
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        ) : null}
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono"
        />
        <button
          type="button"
          onClick={onPick}
          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition shrink-0 flex items-center gap-1.5 cursor-pointer border border-slate-300"
        >
          <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
          <span>Pick</span>
        </button>
      </div>
    </div>
  );
}

export default function HomeSectionsEditor({ sections = {}, updateSectionField, openMediaPicker }) {
  const [group, setGroup] = useState('all');

  const startupPill = {
    ...HOME_DEFAULTS.startup_pill,
    ...(sections.startup_pill || {}),
  };

  const heroSlides = Array.isArray(sections.editorial_hero_slides) && sections.editorial_hero_slides.length > 0
    ? sections.editorial_hero_slides
    : HOME_DEFAULTS.editorial_hero_slides;

  const solutionsSec = {
    ...HOME_DEFAULTS.editorial_solutions,
    ...(sections.editorial_solutions || {}),
    cards: Array.isArray(sections.editorial_solutions?.cards) && sections.editorial_solutions.cards.length > 0
      ? sections.editorial_solutions.cards
      : HOME_DEFAULTS.editorial_solutions.cards,
    startup_banner: {
      ...HOME_DEFAULTS.editorial_solutions.startup_banner,
      ...(sections.editorial_solutions?.startup_banner || {}),
    },
  };

  const collectionsSec = {
    ...HOME_DEFAULTS.editorial_collections,
    ...(sections.editorial_collections || {}),
    items: Array.isArray(sections.editorial_collections?.items) && sections.editorial_collections.items.length > 0
      ? sections.editorial_collections.items
      : HOME_DEFAULTS.editorial_collections.items,
  };

  const processSec = {
    ...HOME_DEFAULTS.editorial_process,
    ...(sections.editorial_process || {}),
    steps: Array.isArray(sections.editorial_process?.steps) && sections.editorial_process.steps.length > 0
      ? sections.editorial_process.steps
      : HOME_DEFAULTS.editorial_process.steps,
  };

  const qualitySec = {
    ...HOME_DEFAULTS.editorial_quality,
    ...(sections.editorial_quality || {}),
    badges: Array.isArray(sections.editorial_quality?.badges) && sections.editorial_quality.badges.length > 0
      ? sections.editorial_quality.badges
      : HOME_DEFAULTS.editorial_quality.badges,
    images: Array.isArray(sections.editorial_quality?.images) && sections.editorial_quality.images.length > 0
      ? sections.editorial_quality.images
      : HOME_DEFAULTS.editorial_quality.images,
  };

  const capabilitiesSec = {
    ...HOME_DEFAULTS.editorial_capabilities,
    ...(sections.editorial_capabilities || {}),
    items: Array.isArray(sections.editorial_capabilities?.items) && sections.editorial_capabilities.items.length > 0
      ? sections.editorial_capabilities.items
      : HOME_DEFAULTS.editorial_capabilities.items,
  };

  const gfDefaults = HOME_DEFAULTS.global_footprint;
  const gf = sections.global_footprint || {};
  const footprintSec = {
    ...gfDefaults,
    ...gf,
    uk_card: {
      ...gfDefaults.uk_card,
      ...(gf.uk_card || {}),
      bullets: Array.isArray(gf.uk_card?.bullets) && gf.uk_card.bullets.length > 0
        ? gf.uk_card.bullets
        : gfDefaults.uk_card.bullets,
    },
    morocco_card: {
      ...gfDefaults.morocco_card,
      ...(gf.morocco_card || {}),
      bullets: Array.isArray(gf.morocco_card?.bullets) && gf.morocco_card.bullets.length > 0
        ? gf.morocco_card.bullets
        : gfDefaults.morocco_card.bullets,
    },
    china_card: {
      ...gfDefaults.china_card,
      ...(gf.china_card || {}),
      bullets: Array.isArray(gf.china_card?.bullets) && gf.china_card.bullets.length > 0
        ? gf.china_card.bullets
        : gfDefaults.china_card.bullets,
    },
    pillars: Array.isArray(gf.pillars) && gf.pillars.length > 0 ? gf.pillars : gfDefaults.pillars,
    photos: Array.isArray(gf.photos) && gf.photos.length > 0 ? gf.photos : gfDefaults.photos,
    flyer: { ...gfDefaults.flyer, ...(gf.flyer || {}) },
    partnership_banner: { ...gfDefaults.partnership_banner, ...(gf.partnership_banner || {}) },
  };

  const counters = Array.isArray(sections.counter_section?.counters) && sections.counter_section.counters.length > 0
    ? sections.counter_section.counters
    : [
        { value: '100+', title: 'Garment categories', subtitle: 'Available' },
        { value: '5+', title: 'Years of experience', subtitle: 'In Export' },
        { value: '230+', title: 'Manufacturing units', subtitle: 'Audited' },
        { value: '17+', title: 'Associated countries', subtitle: 'Global' },
      ];

  const trustSec = {
    ...HOME_DEFAULTS.editorial_trust,
    ...(sections.editorial_trust || {}),
  };

  const certLogos = Array.isArray(sections.cert_logos) && sections.cert_logos.length > 0
    ? sections.cert_logos
    : HOME_DEFAULTS.cert_logos;

  const ctaSec = {
    ...HOME_DEFAULTS.editorial_cta,
    ...(sections.editorial_cta || {}),
  };

  const show = (key) => group === 'all' || group === key;

  const tabs = [
    { id: 'all', label: 'All Home Sections' },
    { id: 'footprint', label: 'UK / Morocco / China' },
    { id: 'hero', label: 'Hero Slider' },
    { id: 'solutions', label: 'Solutions & Start-Up' },
    { id: 'collections', label: 'Collections' },
    { id: 'quality', label: 'Process & Quality' },
    { id: 'trust', label: 'Stats, Certs & CTA' },
  ];

  const updateFootprint = (patch) => {
    updateSectionField('global_footprint', {
      ...footprintSec,
      ...patch,
    });
  };

  return (
    <div className="space-y-6">
      {/* Quick Section Filter Bar */}
      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroup(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              group === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ================================================================= */}
      {/* 1. GLOBAL FOOTPRINT (UK & MOROCCO CMT + CHINA SOURCING & FLYER)   */}
      {/* ================================================================= */}
      {show('footprint') && (
        <div className="p-6 rounded-2xl bg-white border border-amber-200/90 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full mb-1">
                <Factory className="w-3 h-3" />
                Live Homepage Section
              </span>
              <h3 className="text-base font-black text-slate-900">
                Global Footprint: UK &amp; Morocco C.M.T. + China Filter Fabrics
              </h3>
              <p className="text-xs text-slate-500">
                Edit Wasat Group C.M.T. (UK &amp; Morocco MOQs), China garment &amp; filter press cloth details, workshop photos, partner flyer &amp; partnership banner.
              </p>
            </div>
          </div>

          {/* Section Heading */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={footprintSec.eyebrow}
                onChange={(e) => updateFootprint({ eyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Section Title</label>
              <input
                type="text"
                value={footprintSec.title}
                onChange={(e) => updateFootprint({ title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">Section Subtitle</label>
            <textarea
              rows={2}
              value={footprintSec.subtitle}
              onChange={(e) => updateFootprint({ subtitle: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>

          {/* 3 Cards Grid Editor: UK | Morocco | China */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* UK CMT Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-xs font-black text-slate-900 uppercase tracking-wide">1. UK C.M.T. Factory</div>
              <input
                type="text"
                value={footprintSec.uk_card.badge}
                onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, badge: e.target.value } })}
                placeholder="Badge"
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-amber-800"
              />
              <input
                type="text"
                value={footprintSec.uk_card.title}
                onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, title: e.target.value } })}
                placeholder="Card Title"
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
              />
              <textarea
                rows={3}
                value={footprintSec.uk_card.description}
                onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, description: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-white border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500">Catalogue MOQ</span>
                  <input
                    type="text"
                    value={footprintSec.uk_card.catalogue_moq_value}
                    onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, catalogue_moq_value: e.target.value } })}
                    className="w-full px-2 py-1 rounded border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={footprintSec.uk_card.catalogue_moq_note}
                    onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, catalogue_moq_note: e.target.value } })}
                    className="w-full px-2 py-1 rounded border border-slate-200 text-[10px]"
                  />
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500">O.E.M. MOQ</span>
                  <input
                    type="text"
                    value={footprintSec.uk_card.oem_moq_value}
                    onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, oem_moq_value: e.target.value } })}
                    className="w-full px-2 py-1 rounded border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={footprintSec.uk_card.oem_moq_note}
                    onChange={(e) => updateFootprint({ uk_card: { ...footprintSec.uk_card, oem_moq_note: e.target.value } })}
                    className="w-full px-2 py-1 rounded border border-slate-200 text-[10px]"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-600 uppercase">Bullets</span>
                {footprintSec.uk_card.bullets.map((b, bIdx) => (
                  <input
                    key={bIdx}
                    type="text"
                    value={b}
                    onChange={(e) => {
                      const bullets = [...footprintSec.uk_card.bullets];
                      bullets[bIdx] = e.target.value;
                      updateFootprint({ uk_card: { ...footprintSec.uk_card, bullets } });
                    }}
                    className="w-full px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px]"
                  />
                ))}
              </div>
            </div>

            {/* Morocco CMT Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-xs font-black text-slate-900 uppercase tracking-wide">2. Morocco C.M.T. Factory</div>
              <input
                type="text"
                value={footprintSec.morocco_card.badge}
                onChange={(e) => updateFootprint({ morocco_card: { ...footprintSec.morocco_card, badge: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-amber-800"
              />
              <input
                type="text"
                value={footprintSec.morocco_card.title}
                onChange={(e) => updateFootprint({ morocco_card: { ...footprintSec.morocco_card, title: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
              />
              <textarea
                rows={3}
                value={footprintSec.morocco_card.description}
                onChange={(e) => updateFootprint({ morocco_card: { ...footprintSec.morocco_card, description: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
              />
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                <span className="text-[10px] font-bold text-slate-500">Morocco MOQ &amp; Requirement</span>
                <input
                  type="text"
                  value={footprintSec.morocco_card.moq_value}
                  onChange={(e) => updateFootprint({ morocco_card: { ...footprintSec.morocco_card, moq_value: e.target.value } })}
                  className="w-full px-2 py-1 rounded border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  value={footprintSec.morocco_card.moq_note}
                  onChange={(e) => updateFootprint({ morocco_card: { ...footprintSec.morocco_card, moq_note: e.target.value } })}
                  className="w-full px-2 py-1 rounded border border-slate-200 text-[11px]"
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-600 uppercase">Bullets</span>
                {footprintSec.morocco_card.bullets.map((b, bIdx) => (
                  <input
                    key={bIdx}
                    type="text"
                    value={b}
                    onChange={(e) => {
                      const bullets = [...footprintSec.morocco_card.bullets];
                      bullets[bIdx] = e.target.value;
                      updateFootprint({ morocco_card: { ...footprintSec.morocco_card, bullets } });
                    }}
                    className="w-full px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px]"
                  />
                ))}
              </div>
            </div>

            {/* China Sourcing Office Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-xs font-black text-slate-900 uppercase tracking-wide">3. China Sourcing Office</div>
              <input
                type="text"
                value={footprintSec.china_card.badge}
                onChange={(e) => updateFootprint({ china_card: { ...footprintSec.china_card, badge: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-800"
              />
              <input
                type="text"
                value={footprintSec.china_card.title}
                onChange={(e) => updateFootprint({ china_card: { ...footprintSec.china_card, title: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
              />
              <textarea
                rows={2}
                value={footprintSec.china_card.description}
                onChange={(e) => updateFootprint({ china_card: { ...footprintSec.china_card, description: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
              />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-600 uppercase">Products / Filter Fabrics</span>
                  <button
                    type="button"
                    onClick={() => {
                      updateFootprint({
                        china_card: {
                          ...footprintSec.china_card,
                          bullets: [...footprintSec.china_card.bullets, { label: 'New Item', text: 'Specification details.' }],
                        },
                      });
                    }}
                    className="text-[10px] font-bold text-amber-700 hover:text-amber-800 flex items-center gap-0.5 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add
                  </button>
                </div>
                {footprintSec.china_card.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="p-2 rounded-lg bg-white border border-slate-200 space-y-1">
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={b.label || ''}
                        onChange={(e) => {
                          const bullets = [...footprintSec.china_card.bullets];
                          bullets[bIdx] = { ...bullets[bIdx], label: e.target.value };
                          updateFootprint({ china_card: { ...footprintSec.china_card, bullets } });
                        }}
                        placeholder="Title"
                        className="w-full px-2 py-1 rounded border border-slate-200 text-[11px] font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const bullets = [...footprintSec.china_card.bullets];
                          bullets.splice(bIdx, 1);
                          updateFootprint({ china_card: { ...footprintSec.china_card, bullets } });
                        }}
                        className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={b.text || ''}
                      onChange={(e) => {
                        const bullets = [...footprintSec.china_card.bullets];
                        bullets[bIdx] = { ...bullets[bIdx], text: e.target.value };
                        updateFootprint({ china_card: { ...footprintSec.china_card, bullets } });
                      }}
                      className="w-full px-2 py-1 rounded border border-slate-200 text-[10.5px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Workshop Photos + CMT Partner Flyer */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 pt-2">
            {footprintSec.photos.map((photo, pIdx) => (
              <div key={pIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[11px] font-bold text-slate-700 block">Workshop Photo #{pIdx + 1}</span>
                <ImageField
                  label="Image"
                  value={photo.image}
                  onChange={(val) => {
                    const photos = [...footprintSec.photos];
                    photos[pIdx] = { ...photos[pIdx], image: val };
                    updateFootprint({ photos });
                  }}
                  onPick={() => openMediaPicker(`Select Workshop Photo #${pIdx + 1}`, (url) => {
                    const photos = [...footprintSec.photos];
                    photos[pIdx] = { ...photos[pIdx], image: url };
                    updateFootprint({ photos });
                  })}
                />
                <input
                  type="text"
                  value={photo.caption || ''}
                  onChange={(e) => {
                    const photos = [...footprintSec.photos];
                    photos[pIdx] = { ...photos[pIdx], caption: e.target.value };
                    updateFootprint({ photos });
                  }}
                  placeholder="Photo caption"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                />
              </div>
            ))}

            {/* Partner Flyer */}
            <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2">
              <span className="text-[11px] font-bold text-amber-900 block">CMT Partner Flyer</span>
              <ImageField
                label="Flyer Image"
                value={footprintSec.flyer.image}
                onChange={(val) => updateFootprint({ flyer: { ...footprintSec.flyer, image: val } })}
                onPick={() => openMediaPicker('Select CMT Partner Flyer Image', (url) => {
                  updateFootprint({ flyer: { ...footprintSec.flyer, image: url } });
                })}
              />
              <input
                type="text"
                value={footprintSec.flyer.title}
                onChange={(e) => updateFootprint({ flyer: { ...footprintSec.flyer, title: e.target.value } })}
                placeholder="Flyer card title"
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold"
              />
            </div>
          </div>

          {/* Capability Pills + Partnership Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="text-xs font-bold text-slate-700 block">6 Quality &amp; Capability Pills (comma-separated)</label>
              <input
                type="text"
                value={footprintSec.pillars.join(', ')}
                onChange={(e) => {
                  const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                  updateFootprint({ pillars: list });
                }}
                className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">Order Book Partnership Banner</span>
              <input
                type="text"
                value={footprintSec.partnership_banner.title}
                onChange={(e) => updateFootprint({ partnership_banner: { ...footprintSec.partnership_banner, title: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-bold text-white"
              />
              <textarea
                rows={2}
                value={footprintSec.partnership_banner.description}
                onChange={(e) => updateFootprint({ partnership_banner: { ...footprintSec.partnership_banner, description: e.target.value } })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-[11px] text-slate-200"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={footprintSec.partnership_banner.cta_text}
                  onChange={(e) => updateFootprint({ partnership_banner: { ...footprintSec.partnership_banner, cta_text: e.target.value } })}
                  placeholder="Button label"
                  className="w-full px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[11px] text-white"
                />
                <input
                  type="text"
                  value={footprintSec.partnership_banner.cta_link}
                  onChange={(e) => updateFootprint({ partnership_banner: { ...footprintSec.partnership_banner, cta_link: e.target.value } })}
                  placeholder="/contact"
                  className="w-full px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[11px] font-mono text-amber-300"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 2. HERO SLIDER & START-UP QUICK PILL                              */}
      {/* ================================================================= */}
      {show('hero') && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-600" />
                Hero Carousel Slides &amp; Top Quick Pill
              </h3>
              <p className="text-xs text-slate-500">
                Full-screen rotating banners and overlay headlines on the homepage.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                updateSectionField('editorial_hero_slides', [
                  ...heroSlides,
                  {
                    path: 'images/home-slider/fashion-atelier.jpg',
                    alt: 'Softtex Fashions Slide',
                    hasOverlayText: true,
                    eyebrow: 'SOFTTEX FASHIONS WEAR LIMITED',
                    headlineLead: 'New Headline.',
                    headlineAccent: 'Global Manufacturing.',
                    description: 'Describe your garment manufacturing capability here.',
                    primaryBtnText: 'Explore our capabilities',
                    primaryBtnLink: '/services',
                    secondaryBtnText: 'Start a conversation',
                    secondaryBtnLink: '/contact',
                    values: ['Reliable sourcing', 'Quality focused'],
                  },
                ]);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold transition border border-amber-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Slide</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Floating Start-Up Pill Text</label>
              <input
                type="text"
                value={startupPill.text}
                onChange={(e) => updateSectionField('startup_pill', { ...startupPill, text: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Floating Start-Up Pill Link</label>
              <input
                type="text"
                value={startupPill.link}
                onChange={(e) => updateSectionField('startup_pill', { ...startupPill, link: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-3">
            {heroSlides.map((slide, sIdx) => (
              <div key={sIdx} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-800">Slide #{sIdx + 1}</span>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(slide.hasOverlayText)}
                        onChange={(e) => {
                          const next = [...heroSlides];
                          next[sIdx] = { ...next[sIdx], hasOverlayText: e.target.checked };
                          updateSectionField('editorial_hero_slides', next);
                        }}
                      />
                      Show Headline &amp; Buttons Overlay
                    </label>
                  </div>
                  {heroSlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...heroSlides];
                        next.splice(sIdx, 1);
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      className="text-slate-400 hover:text-red-600 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <ImageField
                    label="Slide Background Image"
                    value={slide.path}
                    onChange={(val) => {
                      const next = [...heroSlides];
                      next[sIdx] = { ...next[sIdx], path: val };
                      updateSectionField('editorial_hero_slides', next);
                    }}
                    onPick={() => openMediaPicker(`Select Banner Image for Slide #${sIdx + 1}`, (url) => {
                      const next = [...heroSlides];
                      next[sIdx] = { ...next[sIdx], path: url };
                      updateSectionField('editorial_hero_slides', next);
                    })}
                  />
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                    <label className="text-[11px] font-bold text-slate-700 block">Image Alt Text</label>
                    <input
                      type="text"
                      value={slide.alt || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[sIdx] = { ...next[sIdx], alt: e.target.value };
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                {slide.hasOverlayText && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <input
                      type="text"
                      value={slide.eyebrow || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[sIdx] = { ...next[sIdx], eyebrow: e.target.value };
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      placeholder="Eyebrow"
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={slide.headlineLead || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[sIdx] = { ...next[sIdx], headlineLead: e.target.value };
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      placeholder="Headline Line 1"
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={slide.headlineAccent || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[sIdx] = { ...next[sIdx], headlineAccent: e.target.value };
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      placeholder="Headline Accent (Italic Line)"
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs italic"
                    />
                    <input
                      type="text"
                      value={slide.description || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[sIdx] = { ...next[sIdx], description: e.target.value };
                        updateSectionField('editorial_hero_slides', next);
                      }}
                      placeholder="Slide description"
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 3. SOLUTIONS CARDS + START-UP ACCELERATOR BANNER                  */}
      {/* ================================================================= */}
      {show('solutions') && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            Comprehensive Apparel Solutions (4 Cards) &amp; Start-Up Banner
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={solutionsSec.eyebrow}
              onChange={(e) => updateSectionField('editorial_solutions', { ...solutionsSec, eyebrow: e.target.value })}
              placeholder="Eyebrow"
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
            <input
              type="text"
              value={solutionsSec.title}
              onChange={(e) => updateSectionField('editorial_solutions', { ...solutionsSec, title: e.target.value })}
              placeholder="Section Title"
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
            />
            <input
              type="text"
              value={solutionsSec.subtitle}
              onChange={(e) => updateSectionField('editorial_solutions', { ...solutionsSec, subtitle: e.target.value })}
              placeholder="Subtitle"
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {solutionsSec.cards.map((card, cIdx) => (
              <div key={cIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const cards = [...solutionsSec.cards];
                      cards[cIdx] = { ...cards[cIdx], title: e.target.value };
                      updateSectionField('editorial_solutions', { ...solutionsSec, cards });
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={card.tag}
                    onChange={(e) => {
                      const cards = [...solutionsSec.cards];
                      cards[cIdx] = { ...cards[cIdx], tag: e.target.value };
                      updateSectionField('editorial_solutions', { ...solutionsSec, cards });
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={card.description}
                  onChange={(e) => {
                    const cards = [...solutionsSec.cards];
                    cards[cIdx] = { ...cards[cIdx], description: e.target.value };
                    updateSectionField('editorial_solutions', { ...solutionsSec, cards });
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                />
                <ImageField
                  label="Card Image"
                  value={card.image}
                  onChange={(val) => {
                    const cards = [...solutionsSec.cards];
                    cards[cIdx] = { ...cards[cIdx], image: val };
                    updateSectionField('editorial_solutions', { ...solutionsSec, cards });
                  }}
                  onPick={() => openMediaPicker(`Select Image for ${card.title}`, (url) => {
                    const cards = [...solutionsSec.cards];
                    cards[cIdx] = { ...cards[cIdx], image: url };
                    updateSectionField('editorial_solutions', { ...solutionsSec, cards });
                  })}
                />
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <span className="text-[11px] font-bold text-amber-900 uppercase">Start-Up Accelerator Banner</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input
                type="text"
                value={solutionsSec.startup_banner.title}
                onChange={(e) => updateSectionField('editorial_solutions', {
                  ...solutionsSec,
                  startup_banner: { ...solutionsSec.startup_banner, title: e.target.value },
                })}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
              />
              <input
                type="text"
                value={solutionsSec.startup_banner.text}
                onChange={(e) => updateSectionField('editorial_solutions', {
                  ...solutionsSec,
                  startup_banner: { ...solutionsSec.startup_banner, text: e.target.value },
                })}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 4. PRODUCT COLLECTIONS                                            */}
      {/* ================================================================= */}
      {show('collections') && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-600" />
            Product Range Collections (5 Cards)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={collectionsSec.eyebrow}
              onChange={(e) => updateSectionField('editorial_collections', { ...collectionsSec, eyebrow: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
            <input
              type="text"
              value={collectionsSec.title}
              onChange={(e) => updateSectionField('editorial_collections', { ...collectionsSec, title: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
            />
            <input
              type="text"
              value={collectionsSec.subtitle}
              onChange={(e) => updateSectionField('editorial_collections', { ...collectionsSec, subtitle: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collectionsSec.items.map((col, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={col.title}
                    onChange={(e) => {
                      const items = [...collectionsSec.items];
                      items[idx] = { ...items[idx], title: e.target.value };
                      updateSectionField('editorial_collections', { ...collectionsSec, items });
                    }}
                    placeholder="Title"
                    className="col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={col.count}
                    onChange={(e) => {
                      const items = [...collectionsSec.items];
                      items[idx] = { ...items[idx], count: e.target.value };
                      updateSectionField('editorial_collections', { ...collectionsSec, items });
                    }}
                    placeholder="100+ Styles"
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={col.description}
                  onChange={(e) => {
                    const items = [...collectionsSec.items];
                    items[idx] = { ...items[idx], description: e.target.value };
                    updateSectionField('editorial_collections', { ...collectionsSec, items });
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                />
                <ImageField
                  label="Collection Photo"
                  value={col.image}
                  onChange={(val) => {
                    const items = [...collectionsSec.items];
                    items[idx] = { ...items[idx], image: val };
                    updateSectionField('editorial_collections', { ...collectionsSec, items });
                  }}
                  onPick={() => openMediaPicker(`Select Photo for ${col.title}`, (url) => {
                    const items = [...collectionsSec.items];
                    items[idx] = { ...items[idx], image: url };
                    updateSectionField('editorial_collections', { ...collectionsSec, items });
                  })}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 5. PROCESS STEPS, QUALITY COLLAGE & BENCHMARKS                    */}
      {/* ================================================================= */}
      {show('quality') && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600" />
              4-Step Sourcing Process &amp; Quality Collage
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {processSec.steps.map((step, sIdx) => (
                <div key={sIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[10px] font-bold text-amber-700">Step {step.number}</span>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const steps = [...processSec.steps];
                      steps[sIdx] = { ...steps[sIdx], title: e.target.value };
                      updateSectionField('editorial_process', { ...processSec, steps });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <textarea
                    rows={3}
                    value={step.description}
                    onChange={(e) => {
                      const steps = [...processSec.steps];
                      steps[sIdx] = { ...steps[sIdx], description: e.target.value };
                      updateSectionField('editorial_process', { ...processSec, steps });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px]"
                  />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={qualitySec.title}
                  onChange={(e) => updateSectionField('editorial_quality', { ...qualitySec, title: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  value={qualitySec.badges.join(', ')}
                  onChange={(e) => updateSectionField('editorial_quality', {
                    ...qualitySec,
                    badges: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })}
                  placeholder="Badges (comma-separated)"
                  className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                />
              </div>
              <textarea
                rows={2}
                value={qualitySec.description}
                onChange={(e) => updateSectionField('editorial_quality', { ...qualitySec, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {qualitySec.images.map((img, iIdx) => (
                  <ImageField
                    key={iIdx}
                    label={`Quality Collage Photo #${iIdx + 1}`}
                    value={img.src}
                    onChange={(val) => {
                      const images = [...qualitySec.images];
                      images[iIdx] = { ...images[iIdx], src: val };
                      updateSectionField('editorial_quality', { ...qualitySec, images });
                    }}
                    onPick={() => openMediaPicker(`Select Quality Photo #${iIdx + 1}`, (url) => {
                      const images = [...qualitySec.images];
                      images[iIdx] = { ...images[iIdx], src: url };
                      updateSectionField('editorial_quality', { ...qualitySec, images });
                    })}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              Operational Intelligence Benchmarks (4 Cards)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {capabilitiesSec.items.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={item.subtitle}
                    onChange={(e) => {
                      const items = [...capabilitiesSec.items];
                      items[idx] = { ...items[idx], subtitle: e.target.value };
                      updateSectionField('editorial_capabilities', { ...capabilitiesSec, items });
                    }}
                    className="w-full px-2.5 py-1 rounded bg-white border border-slate-200 text-[10.5px] font-bold text-amber-700"
                  />
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const items = [...capabilitiesSec.items];
                      items[idx] = { ...items[idx], title: e.target.value };
                      updateSectionField('editorial_capabilities', { ...capabilitiesSec, items });
                    }}
                    className="w-full px-2.5 py-1 rounded bg-white border border-slate-200 text-xs font-bold"
                  />
                  <textarea
                    rows={3}
                    value={item.desc}
                    onChange={(e) => {
                      const items = [...capabilitiesSec.items];
                      items[idx] = { ...items[idx], desc: e.target.value };
                      updateSectionField('editorial_capabilities', { ...capabilitiesSec, items });
                    }}
                    className="w-full px-2.5 py-1 rounded bg-white border border-slate-200 text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 6. STATS COUNTERS, CERTIFICATIONS & CTA                           */}
      {/* ================================================================= */}
      {show('trust') && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              Trust Section Heading &amp; 4 Key Metrics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={trustSec.title}
                onChange={(e) => updateSectionField('editorial_trust', { ...trustSec, title: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
              <input
                type="text"
                value={trustSec.subtitle}
                onChange={(e) => updateSectionField('editorial_trust', { ...trustSec, subtitle: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {counters.map((c, cIdx) => (
                <div key={cIdx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 block uppercase">Counter #{cIdx + 1}</label>
                  <input
                    type="text"
                    value={c.value}
                    onChange={(e) => {
                      const cnts = [...counters];
                      cnts[cIdx] = { ...cnts[cIdx], value: e.target.value };
                      updateSectionField('counter_section', {
                        ...(sections.counter_section || {}),
                        counters: cnts,
                      });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-black text-amber-600"
                  />
                  <input
                    type="text"
                    value={c.title}
                    onChange={(e) => {
                      const cnts = [...counters];
                      cnts[cIdx] = { ...cnts[cIdx], title: e.target.value };
                      updateSectionField('counter_section', {
                        ...(sections.counter_section || {}),
                        counters: cnts,
                      });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-600" />
                Compliance &amp; Certification Marquee Badges
              </h3>
              <button
                type="button"
                onClick={() => updateSectionField('cert_logos', [
                  ...certLogos,
                  { name: 'NEW CERTIFICATION', img: 'images/certificatelogos/accord-logo.png', desc: 'Compliance Standard' },
                ])}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold border border-amber-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Badge
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {certLogos.map((cert, cIdx) => (
                <div key={cIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                    <img
                      src={resolvePreview(cert.img)}
                      alt={cert.name}
                      className="w-full h-full object-contain"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => {
                          const next = [...certLogos];
                          next[cIdx] = { ...next[cIdx], name: e.target.value };
                          updateSectionField('cert_logos', next);
                        }}
                        className="px-2 py-1 rounded bg-white border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={cert.desc || ''}
                        onChange={(e) => {
                          const next = [...certLogos];
                          next[cIdx] = { ...next[cIdx], desc: e.target.value };
                          updateSectionField('cert_logos', next);
                        }}
                        placeholder="Short description"
                        className="px-2 py-1 rounded bg-white border border-slate-200 text-[11px]"
                      />
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={cert.img}
                        onChange={(e) => {
                          const next = [...certLogos];
                          next[cIdx] = { ...next[cIdx], img: e.target.value };
                          updateSectionField('cert_logos', next);
                        }}
                        className="w-full px-2 py-1 rounded bg-white border border-slate-200 text-[10px] font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => openMediaPicker(`Select Logo for ${cert.name}`, (url) => {
                          const next = [...certLogos];
                          next[cIdx] = { ...next[cIdx], img: url };
                          updateSectionField('cert_logos', next);
                        })}
                        className="px-2 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold shrink-0 cursor-pointer"
                      >
                        Pick
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...certLogos];
                      next.splice(cIdx, 1);
                      updateSectionField('cert_logos', next);
                    }}
                    className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Bottom Sourcing Inquiry CTA Banner</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={ctaSec.title}
                onChange={(e) => updateSectionField('editorial_cta', { ...ctaSec, title: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
              <input
                type="text"
                value={ctaSec.cta_text}
                onChange={(e) => updateSectionField('editorial_cta', { ...ctaSec, cta_text: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
              />
            </div>
            <input
              type="text"
              value={ctaSec.description}
              onChange={(e) => updateSectionField('editorial_cta', { ...ctaSec, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>
        </div>
      )}
    </div>
  );
}
