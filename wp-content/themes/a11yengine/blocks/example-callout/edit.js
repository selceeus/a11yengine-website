import { useState } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { TextareaControl, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

const TYPE_CLASSES = {
    info:    'bg-blue-50 border-blue-300 text-blue-900',
    warning: 'bg-yellow-50 border-yellow-300 text-yellow-900',
    success: 'bg-green-50 border-green-300 text-green-900',
    error:   'bg-red-50 border-red-300 text-red-900',
};

export default function Edit({ attributes, setAttributes }) {
    const { message, type } = attributes;
    const [isEditing, setIsEditing] = useState(true);
    const typeClass = TYPE_CLASSES[type] ?? TYPE_CLASSES.info;

    return (
        <div {...useBlockProps()}>
            <EditPreviewToolbar isEditing={isEditing} onToggle={() => setIsEditing(!isEditing)} />
            {isEditing ? (
                <>
                    <SelectControl
                        label={__('Callout Type', 'a11yengine')}
                        value={type}
                        options={[
                            { label: __('Info', 'a11yengine'),    value: 'info' },
                            { label: __('Warning', 'a11yengine'), value: 'warning' },
                            { label: __('Success', 'a11yengine'), value: 'success' },
                            { label: __('Error', 'a11yengine'),   value: 'error' },
                        ]}
                        onChange={(value) => setAttributes({ type: value })}
                    />
                    <TextareaControl
                        label={__('Message', 'a11yengine')}
                        value={message}
                        onChange={(value) => setAttributes({ message: value })}
                    />
                </>
            ) : (
                <div className={`p-4 rounded-lg border-l-4 ${typeClass}`} role="note">
                    <p className="text-sm font-medium">{message}</p>
                </div>
            )}
        </div>
    );
}
