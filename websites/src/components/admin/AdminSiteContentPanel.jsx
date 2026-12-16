import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import FormField from '../common/FormField';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import { companyApi } from '../../services/api';

export default function AdminSiteContentPanel({ siteContent, onSaved }) {
  const [form, setForm] = useState({
    companyName: siteContent.companyName || 'MUKSAFAL Agric & Trading',
    heroHeadline: siteContent.heroHeadline || '',
    heroIntro: siteContent.heroIntro || '',
    shortDescription: siteContent.shortDescription || '',
    aboutIntro: siteContent.aboutIntro || '',
    aboutBackground: siteContent.aboutBackground || '',
    mission: siteContent.mission || '',
    vision: siteContent.vision || '',
    objectivesText: (siteContent.businessObjectives || []).join('\n'),
    tradingApproach: siteContent.tradingApproach || '',
    phone: siteContent.contact?.phone || '',
    email: siteContent.contact?.email || '',
    whatsappNumber: siteContent.contact?.whatsappNumber || '',
    address: siteContent.contact?.address || '',
    businessHours: siteContent.contact?.businessHours || '',
    mapEmbedUrl: siteContent.contact?.mapEmbedUrl || '',
    facebook: siteContent.socialLinks?.facebook || '',
    instagram: siteContent.socialLinks?.instagram || '',
    linkedin: siteContent.socialLinks?.linkedin || '',
    x: siteContent.socialLinks?.x || '',
  });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStatus(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setStatus(null);

    try {
      await companyApi.updateSiteContent({
        companyName: form.companyName.trim(),
        heroHeadline: form.heroHeadline.trim(),
        heroIntro: form.heroIntro.trim(),
        shortDescription: form.shortDescription.trim(),
        aboutIntro: form.aboutIntro.trim(),
        aboutBackground: form.aboutBackground.trim(),
        mission: form.mission.trim(),
        vision: form.vision.trim(),
        businessObjectives: form.objectivesText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
        tradingApproach: form.tradingApproach.trim(),
        contact: {
          phone: form.phone.trim(),
          email: form.email.trim(),
          whatsappNumber: form.whatsappNumber.trim(),
          address: form.address.trim(),
          businessHours: form.businessHours.trim(),
          mapEmbedUrl: form.mapEmbedUrl.trim(),
        },
        socialLinks: {
          facebook: form.facebook.trim(),
          instagram: form.instagram.trim(),
          linkedin: form.linkedin.trim(),
          x: form.x.trim(),
        },
      });
      setStatus({ type: 'ok', message: 'Company website content updated successfully.' });
      await onSaved();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not update website content.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
      <h2 className="mb-1 text-xl font-bold text-brand-forest">Website Content &amp; Contact</h2>
      <p className="mb-6 text-sm text-brand-muted">
        Update MUKSAFAL Agric &amp; Trading company details, About Us copy, WhatsApp number, and
        official contact information without editing code.
      </p>

      {status ? (
        <FormNotice
          variant={status.type === 'ok' ? 'validated' : 'error'}
          title={status.type === 'ok' ? 'Saved' : 'Error'}
        >
          {status.message}
        </FormNotice>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField id="sc-name" label="Company Name" required>
            <input
              id="sc-name"
              type="text"
              value={form.companyName}
              onChange={(e) => setField('companyName', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField id="sc-hero" label="Homepage Hero Headline">
            <input
              id="sc-hero"
              type="text"
              value={form.heroHeadline}
              onChange={(e) => setField('heroHeadline', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField id="sc-hero-intro" label="Homepage Hero Introduction" fullWidth>
            <textarea
              id="sc-hero-intro"
              rows={2}
              value={form.heroIntro}
              onChange={(e) => setField('heroIntro', e.target.value)}
              className="form-field__control"
              style={{ minHeight: '76px' }}
            />
          </FormField>
          <FormField id="sc-about-bg" label="About Us — Company Background" fullWidth>
            <textarea
              id="sc-about-bg"
              rows={3}
              value={form.aboutBackground}
              onChange={(e) => setField('aboutBackground', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField id="sc-mission" label="Mission Statement">
            <textarea
              id="sc-mission"
              rows={3}
              value={form.mission}
              onChange={(e) => setField('mission', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField id="sc-vision" label="Vision Statement">
            <textarea
              id="sc-vision"
              rows={3}
              value={form.vision}
              onChange={(e) => setField('vision', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField
            id="sc-objectives"
            label="Business Objectives"
            helperText="One objective per line"
          >
            <textarea
              id="sc-objectives"
              rows={3}
              value={form.objectivesText}
              onChange={(e) => setField('objectivesText', e.target.value)}
              className="form-field__control"
            />
          </FormField>
          <FormField id="sc-approach" label="Approach to Agricultural Trading">
            <textarea
              id="sc-approach"
              rows={3}
              value={form.tradingApproach}
              onChange={(e) => setField('tradingApproach', e.target.value)}
              className="form-field__control"
            />
          </FormField>
        </div>

        <div className="border-t border-brand-border pt-6">
          <h3 className="mb-4 text-base font-bold text-brand-forest">
            Official Contact &amp; WhatsApp Details
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField id="sc-phone" label="Official Phone Number">
              <input
                id="sc-phone"
                type="text"
                value={form.phone}
                onChange={(e) => setField('phone', e.target.value)}
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-email" label="Official Email Address">
              <input
                id="sc-email"
                type="text"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                className="form-field__control"
              />
            </FormField>
            <FormField
              id="sc-whatsapp"
              label="Confirmed WhatsApp Number"
              helperText="Digits with country code (e.g., 2348001234567). Leave blank to hide WhatsApp buttons."
            >
              <input
                id="sc-whatsapp"
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setField('whatsappNumber', e.target.value)}
                placeholder="2348001234567"
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-hours" label="Business Hours">
              <input
                id="sc-hours"
                type="text"
                value={form.businessHours}
                onChange={(e) => setField('businessHours', e.target.value)}
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-address" label="Confirmed Office Address" fullWidth>
              <input
                id="sc-address"
                type="text"
                value={form.address}
                onChange={(e) => setField('address', e.target.value)}
                className="form-field__control"
              />
            </FormField>
            <FormField
              id="sc-map"
              label="Google Maps Embed URL"
              optional
              fullWidth
              helperText="Optional — paste only a confirmed https://www.google.com/maps/embed... URL"
            >
              <input
                id="sc-map"
                type="url"
                value={form.mapEmbedUrl}
                onChange={(e) => setField('mapEmbedUrl', e.target.value)}
                placeholder="https://www.google.com/maps/embed?pb=..."
                className="form-field__control"
              />
            </FormField>
          </div>
        </div>

        <div className="border-t border-brand-border pt-6">
          <h3 className="mb-4 text-base font-bold text-brand-forest">
            Official Social Media Links (Optional)
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField id="sc-fb" label="Facebook URL">
              <input
                id="sc-fb"
                type="url"
                value={form.facebook}
                onChange={(e) => setField('facebook', e.target.value)}
                placeholder="https://facebook.com/..."
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-ig" label="Instagram URL">
              <input
                id="sc-ig"
                type="url"
                value={form.instagram}
                onChange={(e) => setField('instagram', e.target.value)}
                placeholder="https://instagram.com/..."
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-li" label="LinkedIn URL">
              <input
                id="sc-li"
                type="url"
                value={form.linkedin}
                onChange={(e) => setField('linkedin', e.target.value)}
                placeholder="https://linkedin.com/company/..."
                className="form-field__control"
              />
            </FormField>
            <FormField id="sc-x" label="X / Twitter URL">
              <input
                id="sc-x"
                type="url"
                value={form.x}
                onChange={(e) => setField('x', e.target.value)}
                placeholder="https://x.com/..."
                className="form-field__control"
              />
            </FormField>
          </div>
        </div>

        <Button type="submit" variant="primary" size="large" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          <span>Save Website Content</span>
        </Button>
      </form>
    </div>
  );
}
