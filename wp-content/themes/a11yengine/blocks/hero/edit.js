import { useState, useEffect } from '@wordpress/element';
import { useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { TextControl, TextareaControl, SelectControl, Button, Spinner } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit({ attributes, setAttributes }) {
    const {
        label, headline, body,
        buttonText, buttonUrl, linkTarget,
        imageId, imageUrl, imageAlt,
        bgImageId, bgImageUrl,
        gravityFormId,
    } = attributes;

    const [isEditing, setIsEditing] = useState(true);
    const [forms, setForms] = useState(null); // null = loading, [] = none found

    useEffect(() => {
        apiFetch({ path: '/gf/v2/forms' })
            .then((data) => {
                // GF REST API returns an object keyed by form ID
                const list = Array.isArray(data)
                    ? data
                    : Object.values(data);
                setForms(list);
            })
            .catch(() => {
                setForms([]); // API unavailable — fall back to manual input
            });
    }, []);

    const formOptions = forms
        ? [
            { label: __('— None —', 'a11yengine'), value: '0' },
            ...forms.map((f) => ({ label: f.title, value: String(f.id) })),
          ]
        : [];

    const showFormInRightColumn = gravityFormId > 0;

    return (
        <div {...useBlockProps()}>
            <EditPreviewToolbar isEditing={isEditing} onToggle={() => setIsEditing(!isEditing)} />
            {isEditing ? (
                <>
                    {/* Background Image */}
                    <div className="mb-4">
                        <p className="text-sm font-medium mb-2">{__('Background Image', 'a11yengine')}</p>
                        {bgImageUrl && (
                            <img src={bgImageUrl} alt="" className="w-full h-24 object-cover rounded mb-2" />
                        )}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={(media) => setAttributes({ bgImageId: media.id, bgImageUrl: media.url })}
                                allowedTypes={['image']}
                                value={bgImageId}
                                render={({ open }) => (
                                    <Button variant="secondary" onClick={open}>
                                        {bgImageUrl ? __('Replace Background Image', 'a11yengine') : __('Upload Background Image', 'a11yengine')}
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                    </div>

                    {/* Foreground Image (hidden when form is selected) */}
                    {!showFormInRightColumn && (
                        <div className="mb-4">
                            <p className="text-sm font-medium mb-2">{__('Foreground Image', 'a11yengine')}</p>
                            {imageUrl && (
                                <img src={imageUrl} alt={imageAlt} className="w-32 h-auto rounded mb-2" />
                            )}
                            <MediaUploadCheck>
                                <MediaUpload
                                    onSelect={(media) => setAttributes({ imageId: media.id, imageUrl: media.url, imageAlt: media.alt ?? '' })}
                                    allowedTypes={['image']}
                                    value={imageId}
                                    render={({ open }) => (
                                        <Button variant="secondary" onClick={open}>
                                            {imageUrl ? __('Replace Foreground Image', 'a11yengine') : __('Upload Foreground Image', 'a11yengine')}
                                        </Button>
                                    )}
                                />
                            </MediaUploadCheck>
							<TextControl
								label={__('Image alternative text', 'a11yengine')}
								help={__('Describe meaningful image content; leave blank if decorative.', 'a11yengine')}
								value={imageAlt}
								onChange={(value) => setAttributes({ imageAlt: value })}
							/>
                        </div>
                    )}

                    {/* Text Fields */}
                    <TextControl
                        label={__('Label', 'a11yengine')}
                        value={label}
                        onChange={(value) => setAttributes({ label: value })}
                    />
                    <TextControl
                        label={__('Headline', 'a11yengine')}
                        value={headline}
                        onChange={(value) => setAttributes({ headline: value })}
                    />
                    <TextareaControl
                        label={__('Body Text', 'a11yengine')}
                        value={body}
                        onChange={(value) => setAttributes({ body: value })}
                    />
                    <TextControl
                        label={__('Button Text', 'a11yengine')}
                        value={buttonText}
                        onChange={(value) => setAttributes({ buttonText: value })}
                    />
                    <TextControl
                        label={__('Button URL', 'a11yengine')}
                        value={buttonUrl}
                        onChange={(value) => setAttributes({ buttonUrl: value })}
                    />
                    <SelectControl
                        label={__('Link Target', 'a11yengine')}
                        value={linkTarget}
                        options={[
                            { label: __('Same Tab', 'a11yengine'),      value: '_self' },
                            { label: __('New Tab', 'a11yengine'),       value: '_blank' },
                            { label: __('Open in Modal', 'a11yengine'), value: 'modal' },
                        ]}
                        onChange={(value) => setAttributes({ linkTarget: value })}
                    />

                    {/* Gravity Form Selector */}
                    <div className="mt-4 border-t border-zinc-200 pt-4">
                        <p className="text-sm font-medium mb-2">{__('Gravity Form (Right Column)', 'a11yengine')}</p>
                        {forms === null && (
                            <span
                                className="flex items-center gap-2 text-sm text-zinc-500"
                                role="status"
                            >
                                <Spinner /> {__('Loading forms…', 'a11yengine')}
                            </span>
                        )}
                        {forms && forms.length > 0 && (
                            <SelectControl
                                label={__('Select Form', 'a11yengine')}
                                value={String(gravityFormId)}
                                options={formOptions}
                                onChange={(value) => setAttributes({ gravityFormId: parseInt(value, 10) })}
                            />
                        )}
                        {forms && forms.length === 0 && (
                            <TextControl
                                label={__('Form ID (manual)', 'a11yengine')}
                                help={__('Gravity Forms REST API not available. Enter the form ID manually.', 'a11yengine')}
                                type="number"
                                min="0"
                                value={gravityFormId > 0 ? String(gravityFormId) : ''}
                                onChange={(value) => setAttributes({ gravityFormId: parseInt(value, 10) || 0 })}
                            />
                        )}
                    </div>
                </>
            ) : (
                /* Preview */
                <div
                    className="relative overflow-hidden bg-zinc-100 min-h-[480px] flex items-center"
                    style={bgImageUrl ? { backgroundImage: `url(${bgImageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
                >
                    {bgImageUrl && <div className="absolute inset-0 bg-zinc-900/70" />}
                    <div className="relative z-10 container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            {label && (
                                <span className={`inline-block text-xs font-semibold uppercase tracking-widest mb-3 ${bgImageUrl ? 'text-zinc-300' : 'text-zinc-600'}`}>
                                    {label}
                                </span>
                            )}
                            {headline && (
                                <h2 className={`text-4xl font-bold mb-4 ${bgImageUrl ? 'text-white' : 'text-zinc-900'}`}>
                                    {headline}
                                </h2>
                            )}
                            {body && (
                                <p className={`text-lg mb-8 ${bgImageUrl ? 'text-zinc-300' : 'text-zinc-700'}`}>
                                    {body}
                                </p>
                            )}
                            {buttonText && (
                                <span className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white">
                                    {buttonText}
                                </span>
                            )}
                        </div>
                        <div>
                            {showFormInRightColumn && (
                                <div className="rounded-xl border border-zinc-300 bg-white/80 p-6 text-center text-zinc-500 text-sm">
                                    {__('Gravity Form', 'a11yengine')} #{gravityFormId}
                                    <br />
                                    <span className="text-xs text-zinc-400">{__('(renders on the front end)', 'a11yengine')}</span>
                                </div>
                            )}
                            {!showFormInRightColumn && imageUrl && (
                                <img src={imageUrl} alt={imageAlt} className="rounded-xl shadow-lg w-full h-auto" />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
