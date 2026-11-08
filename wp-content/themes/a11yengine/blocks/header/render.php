<?php
/**
 * Dynamic render callback for the Header block.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block inner content (empty for this block).
 * @var WP_Block $block      Block instance.
 */

$logo_id     = isset($attributes['logoId'])    ? (int) $attributes['logoId']          : 0;
$logo_url    = isset($attributes['logoUrl'])   ? $attributes['logoUrl']               : '';
$logo_alt    = isset($attributes['logoAlt'])   ? $attributes['logoAlt']               : '';
$button_text = isset($attributes['buttonText']) ? $attributes['buttonText']           : 'Get Started';
$button_url  = isset($attributes['buttonUrl'])  ? $attributes['buttonUrl']            : '';
$link_target = isset($attributes['linkTarget']) ? $attributes['linkTarget']           : '_self';

$button_classes = 'inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';

if ('modal' === $link_target) {
    $modal_id = wp_unique_id('a11y-modal-');
}
?>

<?php if ('modal' === $link_target) : ?>
<style>dialog#<?php echo esc_attr($modal_id); ?>::backdrop{background:rgba(24,24,27,.6)}</style>
<?php endif; ?>

<header id="header" <?php echo get_block_wrapper_attributes(['class' => 'flex items-center justify-between px-6 py-4 bg-white border-b border-zinc-200']); ?>>

<div class="container mx-auto flex justify-between">
    <?php if ($logo_id > 0) : ?>
        <?php echo wp_get_attachment_image($logo_id, 'medium', false, [
            'alt'   => esc_attr($logo_alt ?: get_bloginfo('name')),
            'class' => 'h-10 w-auto',
        ]); ?>
    <?php elseif ($logo_url) : ?>
        <img
            src="<?php echo esc_url($logo_url); ?>"
            alt="<?php echo esc_attr($logo_alt ?: get_bloginfo('name')); ?>"
            class="h-10 w-auto"
        >
    <?php else : ?>
        <img
            src="<?php echo esc_url(get_theme_file_uri('/resources/images/beta-landing/logo.svg')); ?>"
            alt="<?php echo esc_attr($logo_alt ?: get_bloginfo('name')); ?>"
            class="h-10 w-auto"
        >
    <?php endif; ?>

    <?php if ($button_url && $button_text) : ?>
        <?php if ('_blank' === $link_target) : ?>
            <a
                href="<?php echo esc_url($button_url); ?>"
                target="_blank"
                rel="noopener noreferrer"
                class="<?php echo esc_attr($button_classes); ?>"
            ><?php echo esc_html($button_text); ?></a>
        <?php elseif ('modal' === $link_target) : ?>
            <button
                type="button"
                onclick="document.getElementById('<?php echo esc_attr($modal_id); ?>').showModal()"
                class="<?php echo esc_attr($button_classes); ?>"
            ><?php echo esc_html($button_text); ?></button>
        <?php else : ?>
            <a
                href="<?php echo esc_url($button_url); ?>"
                class="<?php echo esc_attr($button_classes); ?>"
            ><?php echo esc_html($button_text); ?></a>
        <?php endif; ?>
    <?php endif; ?>

  </div>
</header>

<?php if ('modal' === $link_target && $button_url) : ?>
<dialog
    id="<?php echo esc_attr($modal_id); ?>"
    aria-label="<?php echo esc_attr($button_text); ?>"
    class="fixed inset-0 z-50 w-full max-w-3xl rounded-lg shadow-xl bg-white p-0 backdrop:bg-zinc-900/60"
>
    <div class="flex items-center justify-end p-3 border-b border-zinc-200">
        <button
            type="button"
            onclick="this.closest('dialog').close()"
            class="inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
            aria-label="<?php esc_attr_e('Close', 'a11yengine'); ?>"
        >&times;</button>
    </div>
    <div class="w-full" style="height:70vh;">
        <iframe
            src="<?php echo esc_url($button_url); ?>"
            class="w-full h-full border-0"
            title="<?php echo esc_attr($button_text); ?>"
        ></iframe>
    </div>
</dialog>
<?php endif; ?>
