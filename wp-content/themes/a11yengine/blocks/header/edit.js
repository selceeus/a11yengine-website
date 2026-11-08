import { useState } from '@wordpress/element';
import { useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import {
	TextControl,
	SelectControl,
	Button,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit({ attributes, setAttributes }) {
    const { logoId, logoUrl, logoAlt, buttonText, buttonUrl, linkTarget } = attributes;
    const [isEditing, setIsEditing] = useState(true);

    return (
        <div {...useBlockProps()}>
            <EditPreviewToolbar isEditing={isEditing} onToggle={() => setIsEditing(!isEditing)} />
            {isEditing ? (
                <>
                    <div className="mb-4">
                        <p className="text-sm font-medium mb-2">{__('Logo Image', 'a11yengine')}</p>
                        {logoUrl && (
                            <img
                                src={logoUrl}
                                alt={logoAlt}
                                className="h-10 w-auto mb-2"
                            />
                        )}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={(media) => setAttributes({
                                    logoId:  media.id,
                                    logoUrl: media.url,
                                    logoAlt: media.alt ?? '',
                                })}
                                allowedTypes={['image']}
                                value={logoId}
                                render={({ open }) => (
                                    <Button variant="secondary" onClick={open}>
                                        {logoUrl
                                            ? __('Replace Logo', 'a11yengine')
                                            : __('Upload Logo', 'a11yengine')}
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
						<TextControl
							label={__('Logo alternative text', 'a11yengine')}
							help={__('Name the brand shown in the logo.', 'a11yengine')}
							value={logoAlt}
							onChange={(value) => setAttributes({ logoAlt: value })}
						/>
                    </div>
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
                            { label: __('Same Tab', 'a11yengine'),        value: '_self' },
                            { label: __('New Tab', 'a11yengine'),         value: '_blank' },
                            { label: __('Open in Modal', 'a11yengine'),   value: 'modal' },
                        ]}
                        onChange={(value) => setAttributes({ linkTarget: value })}
                    />
                </>
            ) : (
                <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-zinc-200">
                    {logoUrl && (
                        <img src={logoUrl} alt={logoAlt} className="h-10 w-auto" />
                    )}
                    {!logoUrl && (
                        <span className="text-zinc-400 text-sm italic">{__('No logo set', 'a11yengine')}</span>
                    )}
                    <span className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white">
                        {buttonText}
                    </span>
                </header>
            )}
        </div>
    );
}
