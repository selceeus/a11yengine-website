import { useState } from '@wordpress/element';
import { useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { Button, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit({ attributes, setAttributes }) {
    const { title, description, iconId, iconUrl, iconAlt } = attributes;
    const [isEditing, setIsEditing] = useState(true);

    return (
        <div data-id="card" {...useBlockProps({ className: 'p-6 rounded-xl bg-white shadow-md border border-zinc-200 not-prose' })}>
            <EditPreviewToolbar isEditing={isEditing} onToggle={() => setIsEditing(!isEditing)} />
            {isEditing ? (
                <>
                    {iconUrl && (
                      <figure className="size-10">
                      <img
                          src={iconUrl}
                          alt={iconAlt}
                          className="size-10"
                      />
                      </figure>
                    )}
                    <MediaUploadCheck>
                      <MediaUpload
                          onSelect={(media) => setAttributes({
                              iconId:  media.id,
                              iconUrl: media.url,
                              iconAlt: media.alt ?? '',
                          })}
                          allowedTypes={['image', 'svg']}
                          value={iconId}
                          render={({ open }) => (
                              <Button variant="secondary" onClick={open}>
                                  {iconUrl
                                      ? __('Replace Icon', 'a11yengine')
                                      : __('Upload Icon', 'a11yengine')
                                  }
                              </Button>
                          )}
                      />
                    </MediaUploadCheck>
					<TextControl
						label={__('Icon alternative text', 'a11yengine')}
						help={__('Describe meaningful icon content; leave blank if decorative.', 'a11yengine')}
						value={iconAlt}
						onChange={(value) => setAttributes({ iconAlt: value })}
					/>
                    <TextControl
                        label={__('Title', 'a11yengine')}
                        value={title}
                        onChange={(value) => setAttributes({ title: value })}
                    />
                    <TextControl
                        label={__('Description', 'a11yengine')}
                        value={description}
                        onChange={(value) => setAttributes({ description: value })}
                    />
                </>
            ) : (
                <div className="mt-4 p-4 bg-zinc-50 rounded-lg border border-zinc-100">
                  {iconUrl && (
                    <figure className="size-10">
                      <img
                          src={iconUrl}
                          alt={iconAlt}
                          className="size-10"
                      />
                    </figure>
                  )}
                    <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
                    <p className="text-zinc-600 text-sm">{description}</p>
                </div>
            )}
        </div>
    );
}
