import { BlockControls } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function EditPreviewToolbar({ isEditing, onToggle }) {
    return (
        <BlockControls>
            <ToolbarGroup>
                <ToolbarButton
                    icon={isEditing ? 'visibility' : 'edit'}
                    label={isEditing ? __('Preview', 'a11yengine') : __('Edit', 'a11yengine')}
                    onClick={onToggle}
                />
            </ToolbarGroup>
        </BlockControls>
    );
}
