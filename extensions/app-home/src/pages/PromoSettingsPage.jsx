import {useState} from 'preact/hooks';

export default function PromoSettingsPage() {
  // Form values (what the merchant types)
  const [title, setTitle] = useState('Buy 2 promo, 15% off cheaper');
  const [tagsText, setTagsText] = useState('promo');
  const [percentage, setPercentage] = useState('15');
  const [savedMessage, setSavedMessage] = useState('');

  // Turn "promo, Premium" into ["promo", "Premium"]
  const tags = tagsText
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
  const percentNumber = Number(percentage);

  // Simple validation
  const errors = [];
  if (!title.trim()) errors.push('Title is required.');
  if (tags.length === 0) errors.push('Add at least one tag.');
  if (!(percentNumber > 0 && percentNumber <= 100)) {
    errors.push('Percentage must be between 1 and 100.');
  }

  const handleSave = () => {
    // Session 2: this will create/update the discount and save both metafields
    setSavedMessage(
      `Ready to save: "${title}" · tags: ${tags.join(', ')} · ${percentNumber}%`
    );
  };

  return (
    <s-page heading="Promo discount settings">
      <s-button
        slot="primary-action"
        variant="primary"
        disabled={errors.length > 0}
        onClick={handleSave}
      >
        Save
      </s-button>

      {errors.length > 0 && (
        <s-banner tone="critical" heading="Please fix these before saving">
          {errors.map((error) => (
            <s-paragraph key={error}>• {error}</s-paragraph>
          ))}
        </s-banner>
      )}

      {savedMessage && (
        <s-banner tone="success" heading="Form is valid">
          <s-paragraph>{savedMessage}</s-paragraph>
        </s-banner>
      )}

      <s-section heading="Discount details">
        <s-stack gap="base">
          <s-text-field
            label="Discount title"
            value={title}
            onInput={(event) => setTitle(event.currentTarget.value)}
          />
          <s-text-field
            label="Qualifying product tags"
            details="Separate tags with commas, for example: promo, Premium"
            value={tagsText}
            onInput={(event) => setTagsText(event.currentTarget.value)}
          />
          <s-number-field
            label="Discount percentage"
            min={1}
            max={100}
            suffix="%"
            value={percentage}
            onInput={(event) => setPercentage(event.currentTarget.value)}
          />
        </s-stack>
      </s-section>

      <s-section heading="Preview">
        <s-paragraph>
          Customers who buy any 2 products tagged{' '}
          <s-text type="strong">{tags.join(' or ') || '…'}</s-text> get{' '}
          <s-text type="strong">{percentNumber || 0}% off</s-text> the cheaper
          one.
        </s-paragraph>
      </s-section>
    </s-page>
  );
}