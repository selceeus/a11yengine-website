<?php
/**
 * Dynamic render callback for the Hero block.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block inner content (empty for this block).
 * @var WP_Block $block      Block instance.
 */

$label       = isset($attributes['label'])      ? $attributes['label']      : '';
$headline    = isset($attributes['headline'])   ? $attributes['headline']   : '';
$body        = isset($attributes['body'])       ? $attributes['body']       : '';
$button_text = isset($attributes['buttonText']) ? $attributes['buttonText'] : '';
$button_url  = isset($attributes['buttonUrl'])  ? $attributes['buttonUrl']  : '';
$link_target = isset($attributes['linkTarget']) ? $attributes['linkTarget'] : '_self';
$image_id    = isset($attributes['imageId'])    ? (int) $attributes['imageId']   : 0;
$image_url   = isset($attributes['imageUrl'])   ? $attributes['imageUrl']        : '';
$image_alt   = isset($attributes['imageAlt'])   ? $attributes['imageAlt']        : '';
$bg_image_id = isset($attributes['bgImageId'])  ? (int) $attributes['bgImageId'] : 0;
$bg_image_url = isset($attributes['bgImageUrl']) ? $attributes['bgImageUrl']     : '';
$gravity_form_id = isset($attributes['gravityFormId']) ? (int) $attributes['gravityFormId'] : 0;

$has_bg = (bool) $bg_image_url;

$label_class    = $has_bg ? 'text-zinc-300' : 'text-zinc-600';
$headline_class = $has_bg ? 'text-white'    : 'text-zinc-900';
$body_class     = $has_bg ? 'text-zinc-300' : 'text-zinc-700';

$button_classes = 'inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';

if ('modal' === $link_target) {
    $modal_id = wp_unique_id('a11y-modal-');
}
?>

<?php if ('modal' === $link_target) : ?>
<style>dialog#<?php echo esc_attr($modal_id); ?>::backdrop{background:rgba(24,24,27,.6)}</style>
<?php endif; ?>

<section <?php echo get_block_wrapper_attributes(['class' => 'relative overflow-hidden bg-zinc-100 min-h-[480px] flex items-center']); ?>>

    <?php if ($has_bg) : ?>
        <div
            class="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style="background-image: url('<?php echo esc_url($bg_image_url); ?>')"
            aria-hidden="true"
        ></div>
        <span class="absolute inset-0 bg-zinc-900/70" aria-hidden="true"></span>
    <?php endif; ?>

    <div class="relative z-10 container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div>
            <?php if ($label) : ?>
                <span class="inline-block text-xs font-semibold uppercase tracking-widest <?php echo esc_attr($label_class); ?> mb-3">
                    <?php echo esc_html($label); ?>
                </span>
            <?php endif; ?>

            <?php if ($headline) : ?>
                <h1 class="text-4xl font-bold <?php echo esc_attr($headline_class); ?> mb-4">
                    <?php echo esc_html($headline); ?>
                </h1>
            <?php endif; ?>

            <?php if ($body) : ?>
                <p class="<?php echo esc_attr($body_class); ?> text-lg mb-8">
                    <?php echo esc_html($body); ?>
                </p>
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

        <div>
            <?php if ($gravity_form_id > 0 && function_exists('gravity_form')) : ?>
                <?php gravity_form($gravity_form_id, false, false, false, null, true); ?>
            <?php elseif ($image_id > 0) : ?>
                <?php echo wp_get_attachment_image($image_id, 'large', false, [
                    'alt'   => esc_attr($image_alt),
                    'class' => 'rounded-xl shadow-lg w-full h-auto',
                ]); ?>
            <?php elseif ($image_url) : ?>
                <img
                    src="<?php echo esc_url($image_url); ?>"
                    alt="<?php echo esc_attr($image_alt); ?>"
                    class="rounded-xl shadow-lg w-full h-auto"
                >
            <?php endif; ?>
        </div>

    </div>

</section>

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
