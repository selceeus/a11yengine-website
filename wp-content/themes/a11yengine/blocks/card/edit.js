import { useState } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit({ attributes, setAttributes }) {
    const { title, description } = attributes;
    const [isEditing, setIsEditing] = useState(true);

    return (
        <div id="card" {...useBlockProps({ className: 'p-6 rounded-xl bg-white shadow-md border border-zinc-200 not-prose' })}>
            <EditPreviewToolbar isEditing={isEditing} onToggle={() => setIsEditing(!isEditing)} />
            {isEditing ? (
                <>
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
                    <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
                    <p className="text-zinc-600 text-sm">{description}</p>
                </div>
            )}
        </div>
    );
}
