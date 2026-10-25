<?php
/**
 * Dynamic render callback for the Callout block.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Block inner content (empty for this block).
 * @var WP_Block $block    Block instance.
 */

$type = isset($attributes['type']) ? sanitize_key($attributes['type']) : 'info';
$message = isset($attributes['message']) ? $attributes['message'] : '';

$type_classes = [
    'info'    => 'bg-blue-50 border-blue-300 text-blue-900',
    'warning' => 'bg-yellow-50 border-yellow-300 text-yellow-900',
    'success' => 'bg-green-50 border-green-300 text-green-900',
    'error'   => 'bg-red-50 border-red-300 text-red-900',
];

$role_map = [
    'info'    => 'note',
    'warning' => 'note',
    'success' => 'status',
    'error'   => 'alert',
];

$classes = isset($type_classes[$type]) ? $type_classes[$type] : $type_classes['info'];
$role    = isset($role_map[$type]) ? $role_map[$type] : 'note';
?>

<div id="callout" <?php echo get_block_wrapper_attributes(['class' => "p-4 rounded-lg border-l-4 {$classes}"]); ?> role="<?php echo esc_attr($role); ?>">
    <p class="text-sm font-medium"><?php echo esc_html($message); ?></p>
</div>
